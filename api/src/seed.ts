import dataSource from "./data-source.js";
import { Product } from "./products/product.entity.js";

async function seed(){
    /// 1. open the connection
    await dataSource.initialize();
    const repo = dataSource.getRepository(Product)

    const products : Partial<Product>[] = [];


    //// 2. nake 10,000 producrs in a loop
    for(let i=0 ; i<=10000 ; i++){
            products.push({
                sku : `SKU-${String(i).padStart(5,'0')}`,
                name : `shirt-${i}`,
                priceInPence : 999,
                stock : 1000
        })

    }


    /// 3. save them 1000 at a line
    for (let i = 1 ; i <products.length ; i+=1000){
        await repo.upsert(products.slice(i , i+1000),['sku'])
    }

    /// 4. print the coumt
    console.log('Products : ', await repo.count())

    /// 5. close the connection
    await dataSource.destroy();

}

seed().catch((error) =>{
    console.error(error);
    process.exit(1);
})