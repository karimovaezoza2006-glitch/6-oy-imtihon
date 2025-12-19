 

import {memo} from "react"


const Children = ({count})=>{
    console.log("Children render")
    return <div>Children</div>
}
export default memo(Children);