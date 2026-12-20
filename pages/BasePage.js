import {expect} from '@playwright/test'
export class BasePage{
    constructor(page){
        this.page = page
    }
    async navigateTo(url){
        await this.page.goto(url)
    }
    async getPageTitle(){
        return await this.page.title()
    }
    async getCurrentURL(){
        return this.page.url()
    }
    async verifyPageTitle(expectedTitle){
        console.log('Verifying Page Title')
        const actualTitle = await this.getPageTitle()
        console.log('Expected Title: ', expectedTitle)
        console.log('Acutal Title: ', actualTitle)
        await expect(this.page).toHaveTitle(expectedTitle)
        console.log('Page Title Verification Passed')
    }
    async verifyPageUrl(expectedURL){
        console.log("Verifying Page URL")
        const acutalURL = await this.getCurrentURL()
        console.log('Expected URL: ', expectedURL)
        console.log('Actual URL: ', acutalURL)
        await expect(this.page).toHaveURL(expectedURL)
        console.log('Page URL Verification Passed')
    }
}