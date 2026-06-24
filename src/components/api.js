import { HfInference } from "@huggingface/inference"

// Yeh .env file se token utha raha hai
// import.meta.env = Vite ka tarika environment variables padhne ka
console.log("HF initialized")
const hf = new HfInference(import.meta.env.VITE_HF_ACCESS_TOKEN)
// const hf = new HfInference(import.meta.env.VITE_HF_ACCESS_TOKEN)

const SYSTEM_PROMPT = `You are an assistant that receives a list of ingredients that a user 
has and suggests a recipe they could make with some or all of those ingredients. You don't 
need to use every ingredient they mention in your recipe. The recipe can include additional 
ingredients they didn't mention, but try not to include too many extra ingredients. Format 
your response in markdown to make it easier to render to a web page
`

export async function getRecipeFromMistral(ingredientsArr) {

    // Array ko string banao: ["tomato","onion"] → "tomato, onion"
    const ingredientsString = ingredientsArr.join(", ")

    try {
       const response = await hf.chatCompletion({
        model: "meta-llama/Llama-3.1-8B-Instruct",
        messages: [
        { 
            role: "system", content: SYSTEM_PROMPT },
        {
            role: "user",
            content: `I have ${ingredientsString}. Please give me a recipe!`
        }
    ],
        max_tokens: 1024
        })

        // HuggingFace ka response structure:
        // response.choices[0].message.content = actual recipe text
        return response.choices[0].message.content

    } 
    catch(err){
        console.log(err)
        console.log(err.message)
        console.log(err.cause)
    }
}
