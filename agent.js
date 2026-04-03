import  {GoogleGenAI,Type} from "@google/genai"; 
const ai=new GoogleGenAI({apiKey:" "});
const sum={
    name:"sum_numbers",
    description:"calculate the sum of the two numbers given",
    parameters:{
        type:Type.OBJECT,
        properties:{
            'a':{ 
         type:Type.NUMBER,
         description:"the first number"
        },
        'b':{
            type:Type.NUMBER,
            description:"the second number"
        },
    },
    required:['a','b']
    },
};
function sumNumber({a,b})
{
    return a+b;
}
const prime={
    name:"is_prime",
    description:"check if  the given number is prime or not",
    parameters:{
         type:Type.OBJECT,
        properties:{
            'n':{
                type:Type.NUMBER,
                description:"the number to check if the number is prime or not"
            },
        },
        required:['n']
    },
}
function isPrime(n)
{
    return n>1 && Array.from({length:n-2},(_,i)=>i+2).every(i=>n%i!==0);
}
const multiplication={
    name:"multiply_numbers",
    description:"calculate the product of the two numbers given",
    parameters:{
        type:Type.OBJECT,
        properties:{
            'x':{
                type:Type.NUMBER,
                description:"the first number"
            },
             'y':{
                type:Type.NUMBER,
                description:" the second number"
             },
        },required:['x','y']
    }
}
function multiplyNumbers({x,y})
{
    return x*y;
}
const response=await ai.models.generateContent({
    model:"gemini-3-flash-preview",
    contents:"2 and 3 ki sum entha aitadhi?",
    config:{
        tools:[
             {functionDeclarations:[sum,prime,multiplication]}
        ]
    }
}) 
 if(response.functionCalls&&response.functionCalls.length>0)
    {
        const call=response.functionCalls[0];
        if(call.name=="multiply_numbers")
        {
            const result=multiplyNumbers(call.args);
            console.log("the product is"+result); 
        }
        else if(call.name=="is_prime")
        {
            const result=isPrime(call.args.n);
            console.log("the number is "+result)
        }
        else if(call.name=="sum_numbers")
        {
            const result=sumNumber(call.args);
            console.log("the sum is "+result);
        }
        else{
            console.log(response.text);
        }
    }  