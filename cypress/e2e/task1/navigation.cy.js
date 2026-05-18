describe('Navigation Tests', () => {

  beforeEach(() => {

    cy.visit('https://www.saucedemo.com')

    cy.get('[data-test="username"]')
      .type('standard_user')

    cy.get('[data-test="password"]')
      .type('secret_sauce')

    cy.get('[data-test="login-button"]')
      .click()

  })

  it('Open Menu', () => {

    cy.get('#react-burger-menu-btn')
      .click()

    cy.get('.bm-menu')
      .should('be.visible')

  })

  it('Visit Different Pages', () => {

    cy.get('.inventory_item_name')
      .first()
      .click()

    cy.url()
      .should('include', 'inventory-item')

    cy.get('.inventory_details_name')
      .should('be.visible')

  })

})