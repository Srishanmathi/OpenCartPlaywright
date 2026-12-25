customPage: async({customContext}, use) =>{
    Logger.info('Creating New Browser Page')
    const page = await customContext.newPage()
    await use(page)
    Logger.info('Custom Browser Page Completed')
}