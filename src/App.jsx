import Header from "./components/header"
import Contact from "./components/contact-file"

// Importing the images this way to not face issue during the deplyoment of the project, as it compress itself according to vite due which the directory of folders may change. In result, adding the direct path of img from folders will not work. So we have to import like this as done below.
import Cat from "../src/assets/cat-img.jpeg"
import Dextar from "../src/assets/dextar.jpeg"

export default function App(){

  return(
    <>
    <Header />
    <section className="container">
        <Contact
         img ={Cat}
         name="Mr.Whiskerson"
         phone="123 234 4569"
         email="whiskerson@gmail.com"
        />
        <Contact
         img ={Dextar}
         name=" Dextar the Scientist"
         phone="828 235 3469"
         email="dextarlab@gmail.com"
        />
        <Contact
         img ="../src/assets/micky.jpeg"
         name="Micky Mouse"
         phone="889 284 9999"
         email="mickymouse@gmail.com"
        />
        <Contact
         img ="../src/assets/sponge.jpeg"
         name="Mr.Sponge"
         phone="099 222 9898"
         email="spongethebob@gmail.com"
        />
        <Contact
         img ="../src/assets/sponge.jpeg"
         name="Mr.Sponge"
         phone="099 222 9898"
         email="spongethebob@gmail.com"
        />
        <Contact
         img ="../src/assets/sponge.jpeg"
         name="Mr.Sponge"
         phone="099 222 9898"
         email="spongethebob@gmail.com"
        />
        <Contact
         img ="../src/assets/sponge.jpeg"
         name="Mr.Sponge"
         phone="099 222 9898"
         email="spongethebob@gmail.com"
        />
        <Contact
         img ="../src/assets/sponge.jpeg"
         name="Mr.Sponge"
         phone="099 222 9898"
         email="spongethebob@gmail.com"
        />
    </section>
    </>
  )
}