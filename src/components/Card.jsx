import nerdImage from '../assets/images/illustration.png'
import { StyledTitle } from './styles/Custom.styles'
import Button from "./Button"
import {CardContainer,  ContentContainer, ButtonContainer} from './styles/Container.styles'
import {Tag, H1, P, Image} from './styles/Elements'
export default function Card() {
  return (
    <CardContainer>
        <ContentContainer>
            <Tag color = "#4361ee" >EXCLUSIVE</Tag>
            <H1><StyledTitle text = "React styled components" color ="#fff" bac = "20px" /></H1>
            <P>Exclusiv React JS Tutorial on Styled Components where you will learn why we need this & how to use it.</P>
            <ButtonContainer>
                <Button link="https://lwsbd.link/rsc" text="Watch now" />
                <Button link="https://lwsbd.link/react" text="Github repo" />
            </ButtonContainer>
              <Image src={nerdImage} alt="Nerd" width="300px" />
        </ContentContainer>
    </CardContainer>
  )
}
