import React, {useState, useEffect} from "react"
import faq from "../api/faq.json"
import FAQ from "../components/UI/FAQ"

const Accordion = () => {
  const [data, setData] = useState([])
  const [activeId, setActiveId] = useState(false);

 const handleButton = (id) => {
    setActiveId((privId)=> (privId === id ? false : id))
   // (false) => (false === 3 ? false : 3)
 }

useEffect(() => {
  setData(faq)
}, [])

  return(<>
  <h1>The Accordion</h1>
  <ul className="section-accordion">
    {
      data.map((curElem)=>{
        return (
          <FAQ
            key={curElem.id}
            curData={curElem}
            isActive={activeId === curElem.id}
            onToggle={() => handleButton(curElem.id)}
          />
        );
      })
    }
  </ul>
  </>)

}

export default Accordion

