import { useLoaderData } from "react-router-dom";

export default function Post() {
    const post = useLoaderData()

    return(
        <div>post</div>
    )
}