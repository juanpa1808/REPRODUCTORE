import { dev } from "astro";
import type { Song } from "../types/song"
import { FaPlay } from 'react-icons/fa';

export default function (props: Props) {

    function handlerClick() {
        alert(props.cancion.title)
    }

    return (
        <div className="">
            <div className="flex grid-cols-2 items-center border border-amber-300 p-10 bg-neutral-950 hover:scale-105 duration-400 cursor-pointer" onClick={handlerClick}>

                <img className="w-30 rounded-full" src={props.cancion.image.url} alt="" />
                <div className="text-yellow-50">
                    <h1 className="text-3xl px-8">
                        {props.cancion.title}
                    </h1>
                    <p className="text-2xl px-8 py-2">
                        {props.cancion.author}
                    </p>
                </div>
                <FaPlay className="border bg-amber-200 rounded-full  p-5 size-16  hover:bg-amber-200-800 hover:text-amber-600 transition" />
            </div>
        </div>

    )
}

interface Props {
    cancion: Song
    
}

