export interface Article {
    id: string;
    title: string;       
    description: string;
    image: string;       
}

export type AppNavParams = {
    Feed: undefined;
    ArticleView: { itemData: Article };
};