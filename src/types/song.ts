export interface Song {
     _id: string
     title: string
     album: string
     author: string
     audio: {
        url: string
        id: string
        filname:string
     }
     image: {
     url: string
     id: string
     filename: string
     }
}