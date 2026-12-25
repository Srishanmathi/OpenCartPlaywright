import {test, expect} from '@playwright/test'
test('Verifying Multiple Browser Contexts', async({browser}) =>{
    console.log('Creating User 1 Context')
    const user1Context = await browser.newContext()
    const user1Page = await user1Context.newPage()  
    console.log('Creating User 2 Context')
    const user2Context = await browser.newContext()
    const user2Page  = await user2Context.newPage()
    console.log('Opening Website for User 1')
    await user1Page.goto('https://tutorialsninja.com/demo/');
    console.log('Opening Website for User 2')
    await user2Page.goto('https://tutorialsninja.com/demo/');
    await expect(user1Page).toHaveTitle('Your Store');
    await expect(user2Page).toHaveTitle('Your Store');
    console.log('Both User Sessions Verified Successfully');
    await user1Context.close();
    await user2Context.close();
})