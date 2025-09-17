export default function Contact(props){
    
    // Here I can also use the Destructuring property of the JS as the props is an Object type
    // So we can also pass the attributes name in th place of the props in the argumnet section which is called destructuring. (i.e - img, name, phone, email)

    return(
        <article>
            <img src={props.img} />
            <h3>{props.name}</h3>

            <div className="phone-info">
                <img src="../src/assets/phone-icon.png" alt="Phone Icon" />
                <p>{props.phone}</p>
            </div>

            <div className="email-info">
                <img src="../src/assets/mail-icon.png" alt="Mail Icon" />
                <p>{props.email}</p>
            </div>
        </article>
    )
}