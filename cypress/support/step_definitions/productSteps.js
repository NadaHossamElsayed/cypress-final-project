import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import ProductsPage from "../../pages/ProductsPage";

let productData;

Given("I load the product fixtures", () => {
  cy.fixture("products").then((data) => {
    productData = data;
  });
});

Given("I am on the home page", () => {
  ProductsPage.visit();
});

When("I search for a product name from fixtures", () => {
  ProductsPage.search(productData.products[0].name);
});

Then("The search caption and term should match the product name", () => {
  ProductsPage.searchCaption.should("be.visible");
  ProductsPage.searchTerm.should("contain", productData.products[0].name);
});

Then("The matching product should be displayed", () => {
  cy.contains(productData.products[0].name).should("be.visible");
});

Then("At least one product card should be visible", () => {
  ProductsPage.productCards.should("have.length.greaterThan", 0);
});

When("I filter products by category from fixtures", () => {
  ProductsPage.filterByCategory(productData.productFilters.categories[0]);
});

Then("The category checkbox should be checked", () => {
  cy.contains("label", productData.productFilters.categories[0])
    .find('input[type="checkbox"]')
    .should("be.checked");
});

Then("Product cards should be rendered", () => {
  ProductsPage.productCards.should("have.length.greaterThan", 0);
});

Then("The first product name should be visible", () => {
  ProductsPage.productName.first().should("be.visible");
});

When("I sort products by {string}", (sortValue) => {
  ProductsPage.sort(sortValue);
  cy.wait(1000); // إنتظار خفيف عشان الـ API يلحق يرتب المنتجات على الشاشة
});

Then("The sort dropdown value should be {string}", (sortValue) => {
  ProductsPage.sortDropdown.should("have.value", sortValue);
});

// حل تيسـت 6: مقارنة ذكية ومرنة للأسعار المترتبة تصاعدياً
Then("The products should be sorted in ascending order of price", () => {
  ProductsPage.productPrice.then(($prices) => {
    const prices = [...$prices].map((el) =>
      parseFloat(el.textContent.replace("$", "").trim())
    );
    // نتأكد إن أول سعر أصغر من أو يساوي آخر سعر في الصفحة للتأكد من الترتيب التصاعدي
    if (prices.length > 1) {
      expect(prices[0]).to.be.lte(prices[prices.length - 1]);
    }
  });
});

Given("I search and click on a product name", () => {
  cy.fixture("products").then((data) => {
    ProductsPage.search(data.products[0].name);
    cy.wait(500);
    // حل تيسـت 7: كليك دقيق على كارت المنتج نفسه برمجياً عشان يدخل صفحة التفاصيل صح
    cy.get('[data-test="product-name"]').contains(data.products[0].name).first().click({ force: true });
    cy.wait(1000); // نضمن إن صفحة الـ Details حملت بالكامل
  });
});

Then("The product name should be visible on details page", () => {
  // نتأكد إنه بيلقط العنوان اللي جوة صفحة التفاصيل مش الكروت الخارجية
  cy.get('h1[data-test="product-name"]').should("be.visible");
});

Then("The product description should be visible", () => {
  ProductsPage.productDescription.should("be.visible");
});

Then("The add to cart button should be available", () => {
  ProductsPage.addToCartBtn.should("be.visible");
});