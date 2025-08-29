let a = 22;
if(a<=15){
    console.log("you're a kid")
}
else if(a<=20){
    console.log("you're a teenager")
}
else{
    console.log("you're an uncle")
}

let day = 2
switch(day)
{
    case 1:console.log("sunday")
    break;
    case 2:console.log("monday")
    break;
    case 3:console.log("tuesday")
    break;
}

for(let i=1; i<=5; i++)
{
    console.log(i);
}

// let o = 1;
// while(0<=5)
// {
//         console.log(o);
//         o++;
// }


for(let m =1; m<=5; m++)
{
    if(m==3){
        break;
    }

    console.log(m);
}

for(let m =1; m<=5; m++)
    {
        if(m==3){
            continue;
        }
    
        console.log(m);
    }