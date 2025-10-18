
import type { Song } from "../types/song"
import { FaPlay } from 'react-icons/fa';
import SongBar from "./SongBar";
import { useSong } from "../store";

export default function (props: Props) {
    

    function handlerClick() {
        alert(props.cancion.title)
        updateSong(props.cancion)
    }
     const { updateSong } = useSong()
     
    return (

        <div className=" p-3 bg-gradient-to-b from-black via-sky-950 to-black    ">
            <div className="">

            </div>
            <div className="flex grid-cols-2 items-center border rounded-md p-10 bg-neutral-950 hover:scale-105 duration-400 cursor-pointer" onClick={handlerClick}>

                <img className="w-25 rounded-full" src={props.cancion.image.url} alt="" />
                <div className="text-yellow-50">
                    <h1 className="text-3xl px-8" >
                        {props.cancion.title}
                    </h1>
                    <p className="text-2xl px-8 py-2">
                        {props.cancion.author}
                    </p>
                </div>
                <div className="justify-end">
                    <FaPlay className=" border bg-amber-200 rounded-full  p-5 size-16  hover:bg-amber-200-800 hover:text-amber-600 transition" />
                </div>
            </div>
        </div>

    )

}

interface Props {
    cancion: Song

}

