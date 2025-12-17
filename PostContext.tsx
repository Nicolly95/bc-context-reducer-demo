"use client";

import { createContext, Dispatch, ReactNode, useReducer } from "react";
import { PostActions, PostReducer } from "./postReducer";

//o contexto deve armazenar os posts, que devem ter: 
// id, título e corpo do post, o contexto deve ser do tipo lista de post

//1º O tipo do Context, que deve conter os parametros do useState que será usado no Provider:
type Post = {
    id: number,
    title: string,
    body: string
}

type ContextType = {    
    posts: Post[],                                                                  //um array do tipo Post
    dispatch: Dispatch<PostActions>                          //'dispatch' conterá as ações de 'PostActions'
}

//2º A criação do Context:
export const PostContext = createContext<ContextType | null>(null);



//3º A criação do tipo para o Provider:
type Props = {
    children: ReactNode;
}

//4º A criação do componente Provider que fornecerá os valores de 'post, setPost' para seus childrens:
export const PostProvider = ({children}: Props) => {

    //Função que conterá a lista de posts e que manipulará esta lista
    const [posts, dispatch] = useReducer(PostReducer, []);
    
    return(

        //manda o array da lista de posts, e o dispatch que manipula as funções dos posts, para o Provider
        <PostContext.Provider value={ {posts, dispatch} }>
            {children}
        </PostContext.Provider>
    );
}





































