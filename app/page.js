"use client"
import React,{useState,useEffect} from "react"
export default function Meme(){
  const [memes,setMemes] = useState([])
  const [selectedMeme,setSelectedMeme] = useState(null)
  
  useEffect(()=>{
    const fetchMemes = async()=>{
      const res = await fetch("https://api.imgflip.com/get_memes")
      const data = await res.json()
      setMemes(data.data.memes)
      setSelectedMeme(data.data.memes[1])
    }
    fetchMemes()
  },[])
  
  const handleMemeChange = (e) => {
    const memeId = e.target.value;
    const meme = memes.find((m) => m.id === memeId);
    setSelectedMeme(meme);
  }
  
  const handleDownload = async () => {
    if (!selectedMeme) return;
    
    try {
      const response = await fetch(selectedMeme.url);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${selectedMeme.name.replace(/\s+/g, '_')}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Download failed:', error);
    }
  }
  
  return(
    <section className="bg-gray-300 min-h-screen w-full px-4 sm:px-6 md:px-8 lg:px-12 py-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-bold text-black text-center py-6 sm:py-8 md:py-10 text-2xl sm:text-3xl md:text-4xl">🔥 Meme Generator 🔥</h1>
        
        <div className="mb-4">
          <select className="bg-white p-3 w-full outline-0 rounded-lg shadow-md text-sm sm:text-base" onChange={handleMemeChange}>
            {memes.map((meme) => (
              <option className="text-black" key={meme.id} value={meme.id}>{meme.name}</option>
            ))}
          </select>
        </div>
        
        {selectedMeme && (
          <div className="relative w-full pb-6">
            <img 
              src={selectedMeme.url} 
              alt={selectedMeme.name} 
              className="w-full h-auto max-h-[500px] md:max-h-[600px] object-contain mx-auto rounded-lg shadow-lg"
            />
            <div className="mt-6 flex justify-center">
              <button
                onClick={handleDownload}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 sm:px-8 rounded-lg shadow-lg transition-all duration-200 transform hover:scale-105 text-sm sm:text-base"
              >
                📥 Download Meme
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}