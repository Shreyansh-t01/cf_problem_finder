import { useContext,createContext,useState,  type ReactNode } from "react"; 

type ResponseStateType = {
    aiState:boolean,
    setAiState(loading:boolean|((prev:boolean)=>boolean)):void
}
export const ResponseState = createContext<ResponseStateType|null>(null);

export function ResponseProvider({children}:{
    children:ReactNode
}){
    const [aiState,setAiState] = useState(false);

    return(
         <ResponseState.Provider value = {{aiState,setAiState}}>
              {children}
         </ResponseState.Provider>
    )
}

export const useAiState = ()=>{
    const context = useContext(ResponseState);
    if(!context){
        throw new Error("Context not found");
    }
    const {aiState , setAiState} = context;

    return {aiState,setAiState};


    
}