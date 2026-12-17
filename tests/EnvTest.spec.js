import {test} from '@playwright/test'

test('test the env specific values', async ({page})=>{
    console.log(process.env.URL);
    console.log(process.env.USERNAME);
    console.log(process.env.PASSWORD);
})