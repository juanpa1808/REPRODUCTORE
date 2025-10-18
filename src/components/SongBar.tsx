
import { useSong } from "../store"


export default function () {
    const { song } = useSong()
    return (
        <div className="flex items-center border bg-gradient-to-b from-black via-sky-950 to-black    ">
            <div className=""></div>
            <div className="flex items-center p-4 space-x-4">
                <img src={song?.image.url} alt="" className="flex-end w-20 rounded-md" />
                <audio controls className="" src={song?.audio.url} autoPlay> </audio>
            </div>
        </div>
    )
}