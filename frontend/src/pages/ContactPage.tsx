import ChatWidget from "../chatbot/ChatWidget"
import Contact from "../components/contact"

const ContactPage = () => {
  return (
    <div>
      <Contact />
             <ChatWidget mode="public" />
    </div>
  )
}

export default ContactPage