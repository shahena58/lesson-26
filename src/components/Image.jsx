// import React from 'react'

// export default function Image() {
//   return (
//     <div>Image</div>
//   )
// }
export default function Image({ imgSrc, altTag, width }) {
    return <img src={imgSrc} alt={altTag} width={width} />;
}