import ChatWidget from '../chatbot/ChatWidget'
import MediaComp from '../components/media/MediaComp'

const Media = () => {
  return (
    <div>
        <MediaComp />
               <ChatWidget mode="public" />
    </div>
  )
}

export default Media