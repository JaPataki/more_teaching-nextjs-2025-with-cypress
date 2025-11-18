describe('Album Catalog - Interactions', () => {

  it('search searches even with an empty query', () => {
    cy.visit('/');
    cy.get('input[type=text]').clear();
    cy.get('[data-cy="search-button"]').click();
    cy.get("[data-cy='noq']").contains('No Search query');
  });

  it('redirects to the home page when the Spotify button is clicked', () => {
    cy.visit('/');
    cy.get('[data-cy="spotify-button"]').click();
    cy.url().should('eq', `${Cypress.config().baseUrl}/`);
  });


  it("redirects to the author's page when the author's name is clicked", () => {
    cy.visit('/');
    cy.get('[data-cy="author-name"]').first().click();
    cy.url().should('include', '/author/');
  });
  

});
describe("Home Page Albums", () => {
  it("Expected statusCode 500", () => {
    
    cy.intercept("GET", "/api/albums", {
      statusCode: 500,
      body: [{ id: 1, name: "Mocked Album", author_name: "Mock Artist", release_date: "11/11/2025" }]

    }).as("getAlbums");

   
    cy.visit("/");

    
    cy.wait("@getAlbums");

    
    cy.contains("Truhlik nemaš server !").should("be.visible");
   });
});
