import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
// import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { 
  Send, 
  Upload, 
  Bot,
  User,
  ArrowLeft,
  Home
} from 'lucide-react';
// import { Link } from 'react-router-dom';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

// Menggunakan base64 SVG untuk menghindari masalah import gambar
const bardiLogoSvg = `
  <svg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
    <circle cx="20" cy="20" r="20" fill="#3B82F6"/>
    <path d="M12 16L17.5 21.5L28 11" stroke="white" strokeWidth="3" fill="none"/>
    <path d="M12 24L17.5 29.5L28 19" stroke="white" strokeWidth="3" fill="none"/>
  </svg>
`;
const bardiLogoDataUrl = `../../src/assets/bardi-logo.png`;

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

const quickReplies = [
  { label: 'Produk', value: 'Apa saja produk BARDI yang tersedia?' },
  { label: 'Instalasi', value: 'Bagaimana cara instalasi produk BARDI?' },
  { label: 'Garansi', value: 'Informasi garansi produk BARDI' },
  { label: 'Teknis', value: 'Bantuan teknis dan troubleshooting' },
];

const initialMessage: Message = {
  id: '1',
  content: 'Hai Kak. Saat ini kakak terhubung dengan HeyBARDI Tech Support BARDI. Kami siap melayani dan memandu perihal kendala yang kakak alami',
  sender: 'bot',
  timestamp: new Date(),
};

const ChatPage = () => {
  const [messages, setMessages] = useState<Message[]>([initialMessage]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  // Mengubah fungsi ini untuk memanggil Flask API
  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return;

    // Menambahkan pesan pengguna ke state
    const userMessage: Message = {
      id: Date.now().toString(),
      content,
      sender: 'user',
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      // Panggil API di server Flask Python Anda
      const response = await fetch('http://localhost:5000/ask', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query: content }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json();
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        content: data.answer,
        sender: 'bot',
        timestamp: new Date(),
      };
      
      // Menambahkan jawaban bot dari API ke state
      setMessages(prev => [...prev, botResponse]);

    } catch (error) {
      console.error('Error fetching data from Flask API:', error);
      const errorMessage: Message = { 
        id: (Date.now() + 1).toString(),
        content: 'Maaf, terjadi kesalahan saat menghubungi server. Silakan coba lagi.',
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      // Nonaktifkan status loading setelah respons diterima (atau error)
      setIsLoading(false);
    }
  };

  const handleQuickReply = (message: string) => {
    handleSendMessage(message);
  };

  const handleFileUpload = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      handleSendMessage(`[File uploaded: ${file.name}] Saya telah mengunggah file untuk bantuan lebih lanjut.`);
    }
  };

  return (
    <div className="min-h-screen bg-secondary font-inter">
      {/* Header */}
      <header className="border-b bg-background/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <img src={bardiLogoDataUrl} alt="BARDI" />
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    <Bot className="h-5 w-5" />
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h1 className="text-xl font-bold text-foreground">HeyBARDI Assistant</h1>
                  <p className="text-sm text-muted-foreground">AI Customer Support</p>
                </div>
              </div>
            </div>
            <Badge variant="outline" className="bg-green-50 text-green-600 border-green-200">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
              Online
            </Badge>
          </div>
        </div>
      </header>

      {/* Main Chat Area */}
      <main className="container mx-auto px-4 py-6 max-w-4xl">
        <Card className="h-[calc(100vh-100px)] flex flex-col shadow-lg border-0 bg-background/95 backdrop-blur">
          {/* Welcome Section */}
          <div className="p-6 border-b bg-primary text-primary-foreground bg-gradient-to-r from-primary/5 to-secondary/5">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-2">Selamat Datang di BARDI Assistant</h2>
              <p className="text-primary-foreground">
                Kami siap membantu Anda dengan pertanyaan tentang produk, instalasi, garansi, dan dukungan teknis BARDI.
              </p>
            </div>
            
            {/* Quick Replies */}
            <div className="flex flex-wrap justify-center gap-3 mt-4">
              {quickReplies.map((reply) => (
                <Badge
                  key={reply.label}
                  variant="outline"
                  className="cursor-pointer hover:bg-accent hover:text-accent-foreground transition-colors px-4 py-2"
                  onClick={() => handleQuickReply(reply.value)}
                >
                  {reply.label}
                </Badge>
              ))}
            </div>
          </div>

          {/* Messages Area */}
          <ScrollArea ref={scrollAreaRef} className="flex-1 p-6">
            <div className="space-y-6">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-4 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  
                {message.sender === 'bot' && (
                  <Avatar className="h-10 w-10 mt-1 flex-shrink-0 animate-fade-in">
                    {/* AvatarImage untuk logo BARDI */}
                    <img src={bardiLogoDataUrl} alt="BARDI Logo" /> 
                    {/* AvatarFallback ini yang menampilkan ikon default jika gambar tidak ada */}
                    <AvatarFallback className="bg-[#43bcc5] text-white">
                      {/* Ganti ikon panah di sini dengan ikon Bot */}
                      <Bot className="h-5 w-5" /> {/* <--- PERUBAHAN DI SINI */}
                    </AvatarFallback>
                  </Avatar>
                )}
                  <div
                    className={`max-w-[70%] px-4 py-3 rounded-2xl ${
                      message.sender === 'user'
                        ? 'bg-[#43bcc5] text-white'
                        : 'bg-chat-bot-bubble text-chat-bot-bubble-foreground border'
                    }`}
                  >
                    <p className="whitespace-pre-wrap leading-relaxed">{message.content}</p>
                    <p className="text-xs opacity-70 mt-2">
                      {message.timestamp.toLocaleTimeString('id-ID', { 
                        hour: '2-digit', 
                        minute: '2-digit' 
                      })}
                    </p>
                  </div>
                  {message.sender === 'user' && (
                    <Avatar className="h-10 w-10 mt-1">
                      <AvatarFallback className="bg-secondary text-secondary-foreground">
                        <User className="h-5 w-5" />
                      </AvatarFallback>
                    </Avatar>
                  )}
                </div>
              ))}
              
              {isLoading && (
                <div className="flex gap-4 justify-start">
                  <Avatar className="h-10 w-10 mt-1">
                    <img src={bardiLogoDataUrl} alt="BARDI" />
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      <Bot className="h-5 w-5" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="bg-chat-bot-bubble border px-4 py-3 rounded-2xl">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          {/* Input Area */}
          <div className="p-6 border-t bg-muted/20">
            <div className="flex gap-3">
              {/* <Button
                onClick={handleFileUpload}
                variant="outline"
                size="icon"
                className="shrink-0"
              >
                <Upload className="h-4 w-4" />
              </Button> */}
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ketik pesan Anda di sini..."
                className="flex-1 h-12"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage(inputValue);
                  }
                }}
              />
              <Button
                onClick={() => handleSendMessage(inputValue)}
                className="shrink-0 h-12 px-6 bg-primary hover:bg-accent"
                disabled={!inputValue.trim()}
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
            
            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              onChange={handleFileChange}
              accept=".pdf,.doc,.docx,.txt,.jpg,.png,.jpeg"
            />
            
            <p className="text-xs text-muted-foreground mt-3 text-center">
              Tekan Enter untuk mengirim pesan • Tidak Menemukan Jawaban yang sesuai ? Hubungi Tim ahli kami +62 817-717-610
            </p>
          </div>
        </Card>
      </main>
    </div>
  );
};

export default ChatPage;
