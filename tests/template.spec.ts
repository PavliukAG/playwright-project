import {test, expect} from '@playwright/test'

test.beforeAll(async ({playwright})=>{
    console.log(`Before each start:`);
});

test.beforeEach(async ({page}, testInfo)=>{
    console.log(`Running ${testInfo.title}`);
});

test.afterAll(async ({page}, testInfo)=>{
    console.log('Test file was completed.');
});

test.afterEach(async ({page}, testInfo)=>{
    console.log(`Finished ${testInfo.title} with status ${testInfo.status}`);

    if(testInfo.status !== testInfo.expectedStatus)
        console.log(`Did not run as expected, ended up at ${page.url()}`);
    
});

test.describe.skip('Test Case', ()=>{
    test('Test Scenario One', async ({page})=>{
        await test.step('Step One', async()=>{

        });
        await test.step('Step two', async()=>{

        });
    });
});