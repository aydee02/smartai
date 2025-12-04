import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Book, Sparkles, Upload, Image as ImageIcon, Maximize, Save, 
  MessageCircle, ArrowLeft, Send, X, Highlighter, Minimize 
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { translations } from '../translations';
import { Header } from '../components/Header';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { 
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue 
} from '../components/ui/select';
import { Slider } from '../components/ui/slider';
import { Label } from '../components/ui/label';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { generateBookContent, chatWithAI, BookGenerationParams } from '../utils/gemini';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function AIBookGenerator() {
  const { language } = useApp();
  const t = translations[language];
  const navigate = useNavigate();

  // Form State
  const [topic, setTopic] = useState('');
  const [keywords, setKeywords] = useState('');
  const [genre, setGenre] = useState('story');
  const [difficulty, setDifficulty] = useState('medium');
  const [age, setAge] = useState('9-12');
  const [length, setLength] = useState([1000]); // Slider value is array

  // Generation State
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedBook, setGeneratedBook] = useState<string | null>(null);
  const [bookTitle, setBookTitle] = useState('');

  // Editing State
  const [coverImage, setCoverImage] = useState<string | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  
  // Chat State
  const [showChat, setShowChat] = useState(false);
  const [chatMessages, setChatMessages] = useState<{role: 'user' | 'ai', text: string}[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);

  // Helper to save edits from contentEditable to state
  const saveCurrentContent = () => {
    if (contentRef.current) {
      setGeneratedBook(contentRef.current.innerHTML);
    }
  };

  const handleGenerate = async () => {
    if (!topic) return;
    
    setIsGenerating(true);
    setBookTitle(topic);
    
    try {
      const lengthText = length[0] < 700 ? 'short' : length[0] < 1500 ? 'medium' : 'long';
      
      const params: BookGenerationParams = {
        topic,
        keywords,
        genre,
        difficulty,
        age,
        length: `${length[0]} words (${lengthText})`,
        language
      };

      const content = await generateBookContent(params);
      
      // Convert markdown to basic HTML for contentEditable
      const htmlContent = content
        .replace(/^# (.*$)/gim, '<h1>$1</h1>')
        .replace(/^## (.*$)/gim, '<h2>$1</h2>')
        .replace(/^### (.*$)/gim, '<h3>$1</h3>')
        .replace(/\*\*(.*)\*\*/gim, '<b>$1</b>')
        .replace(/\*(.*)\*/gim, '<i>$1</i>')
        .replace(/\n/gim, '<br />');
        
      setGeneratedBook(htmlContent);
    } catch (error) {
      console.error('Failed to generate book:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCoverUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCoverImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleInsertImage = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
          if (contentRef.current) {
            contentRef.current.focus();
            document.execCommand('insertImage', false, reader.result as string);
            // Add style to the last inserted image to make it responsive
            const images = contentRef.current.getElementsByTagName('img');
            const lastImage = images[images.length - 1];
            if (lastImage) {
              lastImage.style.maxWidth = '100%';
              lastImage.style.height = 'auto';
              lastImage.style.borderRadius = '8px';
              lastImage.style.margin = '10px 0';
            }
            saveCurrentContent(); // Save state after insertion
          }
        };
        reader.readAsDataURL(file);
      }
    };
    input.click();
  };

  const handleHighlight = (color: string) => {
    if (contentRef.current) {
      contentRef.current.focus();
      document.execCommand('backColor', false, color);
      saveCurrentContent(); // Save state after highlight
    }
  };

  const handleChatSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || !generatedBook) return;

    const userMsg = chatInput;
    setChatInput('');
    setChatMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsChatLoading(true);

    try {
      // Use text content for context, strip HTML
      const context = contentRef.current?.innerText || generatedBook;
      const response = await chatWithAI(context, userMsg, language);
      setChatMessages(prev => [...prev, { role: 'ai', text: response }]);
    } catch (error) {
      console.error('Chat error:', error);
    } finally {
      setIsChatLoading(false);
    }
  };

  // Helper to explain selected word
  const explainSelection = async () => {
    const selection = window.getSelection();
    if (!selection || selection.isCollapsed) return;
    
    const text = selection.toString();
    // Only explain if it's a reasonably short selection (a few words)
    if (text.length > 50) return;

    setShowChat(true);
    setChatInput(`${t.explainWord}: "${text}"`);
    // Automatically submit would be nice, but let user confirm
  };

  const toggleFullscreen = () => {
    if (!isFullscreen) {
      // Before entering fullscreen (read mode), save the edits
      saveCurrentContent();
    }
    setIsFullscreen(!isFullscreen);
  };

  return (
    <div className={`min-h-screen bg-gray-50 ${isFullscreen ? 'overflow-hidden' : ''}`}>
      {!isFullscreen && <Header />}

      <main className={`${isFullscreen ? 'fixed inset-0 z-50 bg-white overflow-auto' : 'max-w-7xl mx-auto px-4 md:px-8 py-8'}`}>
        
        {/* Fullscreen Header */}
        {isFullscreen && (
          <div className="fixed top-0 left-0 right-0 h-16 bg-white border-b shadow-sm flex items-center justify-between px-4 z-50">
            <h2 className="font-bold text-lg truncate">{bookTitle}</h2>
            <div className="flex items-center gap-2">
               <Button variant="ghost" size="sm" onClick={() => setShowChat(!showChat)}>
                 <MessageCircle className="w-5 h-5 mr-2" />
                 AI Tutor
               </Button>
               <Button variant="ghost" size="icon" onClick={() => setIsFullscreen(false)}>
                 <Minimize className="w-5 h-5" />
               </Button>
            </div>
          </div>
        )}

        <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 ${isFullscreen ? 'pt-20 h-full' : ''}`}>
          
          {/* LEFT COLUMN: FORM (Hidden in Fullscreen) */}
          {!isFullscreen && (
            <div className="lg:col-span-4 space-y-6">
              <div className="flex items-center gap-2 mb-4">
                <Button variant="ghost" className="p-0 h-auto" onClick={() => navigate('/')}>
                  <ArrowLeft className="w-5 h-5 mr-2" />
                </Button>
                <h1 className="text-2xl font-bold text-gray-900">{t.createBookTitle}</h1>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 space-y-6">
                <h2 className="font-semibold text-lg border-b pb-2">{t.requestForm}</h2>
                
                {/* Topic */}
                <div className="space-y-2">
                  <Label>{t.bookTopic} <span className="text-red-500">*</span></Label>
                  <Input 
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder={t.bookTopicPlaceholder}
                  />
                </div>

                {/* Keywords */}
                <div className="space-y-2">
                  <Label>{t.keywords}</Label>
                  <Textarea 
                    value={keywords}
                    onChange={(e) => setKeywords(e.target.value)}
                    placeholder={t.keywordsPlaceholder}
                  />
                </div>

                {/* Genre */}
                <div className="space-y-2">
                  <Label>{t.genre}</Label>
                  <Select value={genre} onValueChange={setGenre}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fairy_tale">{t.genreFairyTale}</SelectItem>
                      <SelectItem value="story">{t.genreStory}</SelectItem>
                      <SelectItem value="non_fiction">{t.genreNonFiction}</SelectItem>
                      <SelectItem value="biography">{t.genreBiography}</SelectItem>
                      <SelectItem value="poem">{t.genrePoem}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Difficulty */}
                <div className="space-y-2">
                  <Label>{t.difficulty}</Label>
                  <RadioGroup value={difficulty} onValueChange={setDifficulty}>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="easy" id="easy" />
                      <Label htmlFor="easy">{t.difficultyEasy}</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="medium" id="medium" />
                      <Label htmlFor="medium">{t.difficultyMedium}</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="academic" id="academic" />
                      <Label htmlFor="academic">{t.difficultyAcademic}</Label>
                    </div>
                  </RadioGroup>
                </div>

                {/* Age */}
                <div className="space-y-2">
                  <Label>{t.readerAge}</Label>
                  <Select value={age} onValueChange={setAge}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="6-8">6-8</SelectItem>
                      <SelectItem value="9-12">9-12</SelectItem>
                      <SelectItem value="13-16">13-16</SelectItem>
                      <SelectItem value="17+">17+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Length */}
                <div className="space-y-2">
                  <Label>{t.textLength} ({length[0]} words)</Label>
                  <Slider 
                    value={length} 
                    onValueChange={setLength} 
                    max={2500} 
                    min={300} 
                    step={100} 
                  />
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>{t.lengthShort}</span>
                    <span>{t.lengthMedium}</span>
                    <span>{t.lengthLong}</span>
                  </div>
                </div>

                <Button 
                  className="w-full bg-[#ec4899] hover:bg-[#db2777] text-white"
                  size="lg"
                  onClick={handleGenerate}
                  disabled={isGenerating || !topic}
                >
                  {isGenerating ? (
                    <Sparkles className="w-5 h-5 mr-2 animate-spin" />
                  ) : (
                    <Sparkles className="w-5 h-5 mr-2" />
                  )}
                  {t.generateBtn}
                </Button>
              </div>
            </div>
          )}

          {/* RIGHT COLUMN: PREVIEW (Full width in Fullscreen) */}
          <div className={`${isFullscreen ? 'col-span-12 px-4 max-w-3xl mx-auto' : 'lg:col-span-8'}`}>
            {!generatedBook ? (
              <div className="h-full min-h-[600px] bg-white rounded-xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-400 p-8 text-center">
                <Book className="w-16 h-16 mb-4 opacity-20" />
                <p className="text-xl font-medium">{t.emptyPreview}</p>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-full">
                
                {/* Toolbar (Hidden in Fullscreen) */}
                {!isFullscreen && (
                  <div className="border-b bg-gray-50 p-3 flex flex-wrap gap-2 items-center justify-between sticky top-0 z-10">
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm" className="relative overflow-hidden">
                        <Upload className="w-4 h-4 mr-2" />
                        {t.uploadCover}
                        <input 
                          type="file" 
                          className="absolute inset-0 opacity-0 cursor-pointer" 
                          onChange={handleCoverUpload}
                          accept="image/*"
                        />
                      </Button>
                      <Button variant="outline" size="sm" onClick={handleInsertImage}>
                        <ImageIcon className="w-4 h-4 mr-2" />
                        {t.insertImage}
                      </Button>
                    </div>
                    
                    <div className="flex items-center gap-1 border-l pl-2">
                      <Highlighter className="w-4 h-4 text-gray-500 mr-1" />
                      <button 
                        onClick={() => handleHighlight('#fecaca')} 
                        className="w-6 h-6 rounded-full bg-red-200 hover:ring-2 ring-offset-1 ring-red-400" 
                        title="Red"
                      />
                      <button 
                        onClick={() => handleHighlight('#bfdbfe')} 
                        className="w-6 h-6 rounded-full bg-blue-200 hover:ring-2 ring-offset-1 ring-blue-400" 
                        title="Blue"
                      />
                      <button 
                        onClick={() => handleHighlight('#bbf7d0')} 
                        className="w-6 h-6 rounded-full bg-green-200 hover:ring-2 ring-offset-1 ring-green-400" 
                        title="Green"
                      />
                      <button 
                        onClick={() => handleHighlight('#fef08a')} 
                        className="w-6 h-6 rounded-full bg-yellow-200 hover:ring-2 ring-offset-1 ring-yellow-400" 
                        title="Yellow"
                      />
                    </div>

                    <div className="flex items-center gap-2 border-l pl-2">
                       <Button variant="ghost" size="sm" onClick={toggleFullscreen}>
                         <Maximize className="w-4 h-4 mr-2" />
                         {t.readFullscreen}
                       </Button>
                       <Button 
                        variant="default" 
                        size="sm" 
                        className="bg-green-600 hover:bg-green-700" 
                        onClick={() => {
                          saveCurrentContent();
                          alert(t.saveBook + '!');
                        }}
                      >
                         <Save className="w-4 h-4 mr-2" />
                         {t.saveBook}
                       </Button>
                    </div>
                  </div>
                )}

                {/* Book Content */}
                <div className="p-8 md:p-12 overflow-auto relative min-h-[500px]">
                   {/* Cover */}
                   {(coverImage || isFullscreen) && (
                     <div className="mb-8 flex justify-center">
                       {coverImage ? (
                         <ImageWithFallback src={coverImage} alt="Cover" className="max-h-[400px] rounded-lg shadow-lg object-cover" />
                       ) : (
                         <div className="w-full max-w-md aspect-[3/4] bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg shadow-lg flex items-center justify-center text-center p-8">
                            <div>
                              <h1 className="text-3xl font-bold text-gray-800 mb-4">{bookTitle}</h1>
                              <p className="text-gray-600">{t.adaptedFor} {language === 'ru' ? 'Smart AI' : 'Smart AI'}</p>
                            </div>
                         </div>
                       )}
                     </div>
                   )}

                   {/* Editable Content */}
                   <div 
                     ref={contentRef}
                     contentEditable={!isFullscreen}
                     className="prose prose-lg max-w-none outline-none"
                     dangerouslySetInnerHTML={{ __html: generatedBook }}
                     onMouseUp={explainSelection}
                     suppressContentEditableWarning={true}
                   />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* AI Chat Overlay */}
        {(showChat || isFullscreen) && (
          <div className={`fixed bottom-4 right-4 w-96 bg-white rounded-xl shadow-2xl border border-gray-200 flex flex-col transition-transform duration-300 transform ${showChat ? 'translate-y-0' : 'translate-y-[120%]'} z-[60]`}>
            <div className="p-4 border-b flex items-center justify-between bg-purple-50 rounded-t-xl">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-600" />
                <span className="font-semibold text-purple-900">AI Tutor</span>
              </div>
              <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={() => setShowChat(false)}>
                <X className="w-4 h-4" />
              </Button>
            </div>
            
            <div className="flex-1 h-[400px] overflow-y-auto p-4 space-y-4">
              {chatMessages.length === 0 && (
                <div className="text-center text-gray-500 mt-10">
                  <p>{t.aiChatPlaceholder}</p>
                  <div className="mt-4 flex flex-wrap justify-center gap-2">
                     <Button variant="outline" size="sm" onClick={() => setChatInput(t.summarize)}>
                       {t.summarize}
                     </Button>
                  </div>
                </div>
              )}
              
              {chatMessages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] rounded-lg p-3 ${msg.role === 'user' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-800'}`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              
              {isChatLoading && (
                 <div className="flex justify-start">
                   <div className="bg-gray-100 rounded-lg p-3 animate-pulse">...</div>
                 </div>
              )}
            </div>

            <form onSubmit={handleChatSubmit} className="p-4 border-t flex gap-2">
              <Input 
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder={t.askAiTutor}
                className="flex-1"
              />
              <Button type="submit" size="icon" disabled={isChatLoading}>
                <Send className="w-4 h-4" />
              </Button>
            </form>
          </div>
        )}
        
        {/* Toggle Chat Button (if not fullscreen and chat hidden) */}
        {!isFullscreen && !showChat && generatedBook && (
          <Button 
            className="fixed bottom-6 right-6 rounded-full h-14 w-14 shadow-xl bg-purple-600 hover:bg-purple-700 z-40"
            onClick={() => setShowChat(true)}
          >
            <MessageCircle className="w-6 h-6 text-white" />
          </Button>
        )}

      </main>
    </div>
  );
}
