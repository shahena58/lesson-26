// import {CardContainer,  ContentContainer, ButtonContainer} from './styles/Container.styles'
// import {Tag, H1, P, Image} from './styles/Elements'
// // import Title from './Title'
// import { StyledTitle } from './styles/Custom.styles'
// export default function Card() {
//   return (
//     <CardContainer>
//         <ContentContainer>
//             <Tag color = "#4361ee" >EXCLUSIVE</Tag>
//             {/* <H1><Title text = "React styled components"/></H1> */}
//             <H1><StyledTitle text = "React styled components" color ="#fff" /></H1>
//             <P>Exclusiv React JS Tutorial on Styled Components where you will learn why we need this & how to use it.</P>
//             <ButtonContainer>
//                 <Button link="https://lwsbd.link/rsc" text="Watch now" />
//                 <Button link="https://lwsbd.link/react" text="Github repo" />
//             </ButtonContainer>
//               <Image src={nerdImage} alt="Nerd" width="300px" />
//         </ContentContainer>
//     </CardContainer>
//   )
// }

import nerdImage from '../assets/images/illustration.png';
import Button from "./Button"
import Content from "./Content"
import Image from "./Image"
import Tag from "./Tag"
export default function Card() {
  return (
    <div className="Card">
        <Content>
            <Tag text = "EXCLUSIVE" />
            <h1>React styled components</h1>
            <p>
                exclusive React Js turorial on styled components where you will learn why we need this & how to use it.
            </p>
            <div className="buttons">
                <Button link = "https://lwsbd.link/rsc" text = "Watch now" />
                <Button link = "https://lwsbd.link/react" text = "Github repo" />
              
            </div>
        </Content>
        <Image imgSrc = {nerdImage} altTag = "nerd" width= "300px" />
    </div>
  )
}



// import Button from "./Button"
// import Content from "./Content"
// import Image from "./Image"
// import Tag from "./Tag"
// export default function Card() {
//   return (
//     <div className="Card">
//         <Content>
//             <Tag text = "EXCLUSIVE" />
//             <h1>React styled components</h1>
//             <p>
//                 exclusive React Js turorial on styled components where you will learn why we need this & how to use it.
//             </p>
//             <div className="buttons">
//                 <Button link = "" text = "" />
//                 <Button link = "" text = "" />
//             </div>
//         </Content>
//         {/* <Image imgSrc = {nerdImage} altTag = "nerd" with = "300px" /> */}
//     </div>
//   )
// }
