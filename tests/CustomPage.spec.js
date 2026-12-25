import {test, expect} from '../fixtures/customFixtures.js'
test('Verify Custom Browser Page', async({customPage}) =>{
    console.log('Step 1 : Opening OpenCart Website')
    await customPage.goto('https://tutorialsninja.com/demo/')
    console.log('Step 2 : Verifying Page Title')
    await expect(customPage).toHaveTitle('Your Store')
    console.log('Step 3 : Verifying Page URL')
    await expect(customPage).toHaveURL('https://tutorialsninja.com/demo/')
})