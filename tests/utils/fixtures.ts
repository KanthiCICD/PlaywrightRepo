const base=require('@playwright/test');

exports.customtest=base.test.extend((
    authenticatedPage: async({browser},use)=>{
        const context=await browser.newContext();
        const page=await context.newPage();
        await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
        await page.waitForLoadState('networkidle');
        await page.getByRole('textbox',{name:'Username'}).fill("Admin");
       await page.getByRole('textbox',{name:'Password'}).fill("admin123");
       await page.getByRole('button',{name:'Login'}).click;
       await page.waitForLoadState('networkidle');
       await use(page);
    }
)