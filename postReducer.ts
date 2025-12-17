

//1º cria os tipos para o tipo oficial do Reducer
type AddAction = {
    type: "add",
    payload: {
        title: string;
        body: string;
    }
}

type RemoveAction = {
    type: "remove",
    payload: {
        id: number
    }
}

type EditAction = {
    type: "edit",
    payload: {
        id: number;
        title: string;
        body: string
    }
}

//Criei esse type aqui de novo porque eu criei ele anteriormente junto com o Context ao invés de separado
type Post = {       
    id: number,
    title: string,
    body: string
}

//2º Cria o tipo oficial do Reducer:
export type PostActions = AddAction | RemoveAction | EditAction;


//3º Cria o Reducer:        
//ele irá receber 'posts' do tipo array de objetos 'Post[]' e fazer 'PostActions'
export const PostReducer = (posts: Post[], action: PostActions) => {
    switch(action.type) {
        case "add":
            return [...posts, {                 //clona o array 'posts' e manda um novo objeto para o array
                id: posts.length, 
                title: action.payload.title, 
                body: action.payload.body
            }];

        case "remove":       //cria novo array com todos os itens menos o item cujo id seja o mesmo recebido
            return posts.filter((item) => item.id !== action.payload.id);
        
        case "edit":
            return posts.map((item) =>                                        //Isso é o operador ternário!
                item.id === action.payload.id ? {
                    ...item, 
                    title: action.payload.title,
                    body: action.payload.body
                } : item
            )          

        default:
            return posts;
    }
}



















































