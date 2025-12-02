function fun(){
    return new Promise((resolve, reject)=>{
        const success = true;
        if (success){
            setTimeout(()=>{
                resolve('Success');
            },3000);
        }
        else{
            reject('Failed')
        }
    });
}
fun().then(result => console.log(result))