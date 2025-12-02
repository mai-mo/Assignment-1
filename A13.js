var arr = [5,2,3,4,6,8]
var largest = 0;
for(let i = 0; i < arr.length; i++)
{
    if (arr[i] > largest){
        largest = arr[i]
    }
}
console.log(largest);