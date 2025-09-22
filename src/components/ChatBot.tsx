// ChatBot.tsx

import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { 
  MessageCircle, 
  Send, 
  Upload, 
  Minimize2, 
  Maximize2, 
  X,
  Bot,
  User
} from 'lucide-react';
import bardiLogo from '@/assets/bardi-logo.png'; // Pastikan path ini benar

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

interface ChatBotProps {
  isOpen: boolean;
  onToggle: () => void;
  isExpanded: boolean;
  onExpandToggle: () => void;
}

const quickReplies = [
  { label: 'Produk', value: 'Apa saja produk BARDI yang tersedia?' },
  { label: 'Instalasi', value: 'Bagaimana cara instalasi produk BARDI?' },
  { label: 'Garansi', value: 'Informasi garansi produk BARDI' },
  { label: 'Teknis', value: 'Bantuan teknis dan troubleshooting' },
];

const initialMessage: Message = {
  id: '1',
  content: 'Halo, saya BARDI Assistant! Ada yang bisa saya bantu terkait produk dan layanan PT BARDI Solusi Otomasi?',
  sender: 'bot',
  timestamp: new Date(),
};

export function ChatBot({ isOpen, onToggle, isExpanded, onExpandToggle }: ChatBotProps) {
  const [messages, setMessages] = useState<Message[]>([initialMessage]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate bot response
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        content: getBotResponse(content),
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const getBotResponse = (userInput: string): string => {
    const input = userInput.toLowerCase();
    
    if (input.includes('produk')) {
      return 'BARDI menyediakan berbagai solusi otomasi seperti smart home, sistem keamanan, dan IoT devices. Produk unggulan kami meliputi smart switches, sensor gerak, kamera keamanan, dan sistem kontrol suhu. Apakah ada produk spesifik yang ingin Anda ketahui?';
    }
    
    if (input.includes('instalasi')) {
      return 'Tim teknis BARDI siap membantu instalasi produk Anda. Kami menyediakan panduan instalasi lengkap dan layanan instalasi profesional. Untuk produk tertentu, instalasi dapat dilakukan sendiri dengan mengikuti manual yang disediakan. Apakah Anda memerlukan bantuan instalasi untuk produk tertentu?';
    }
    
    if (input.includes('garansi')) {
      return 'Semua produk BARDI dilengkapi dengan garansi resmi 1-2 tahun tergantung jenis produk. Garansi mencakup kerusakan manufaktur dan perbaikan tanpa biaya. Untuk klaim garansi, silakan hubungi customer service kami dengan menyertakan bukti pembelian.';
    }
    
    if (input.includes('teknis') || input.includes('troubleshooting')) {
      return 'Tim dukungan teknis BARDI siap membantu Anda 24/7. Kami dapat membantu troubleshooting, konfigurasi, dan optimasi produk. Silakan jelaskan masalah yang Anda alami atau unggah foto/dokumen terkait untuk bantuan yang lebih spesifik.';
    }
    
    return 'Terima kasih atas pertanyaan Anda. Tim BARDI akan membantu Anda dengan informasi yang lebih detail. Apakah ada hal spesifik tentang produk atau layanan BARDI yang ingin Anda ketahui? Anda juga bisa menggunakan tombol cepat di bawah untuk topik umum.';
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

  if (!isOpen) {
    return (
      <Button
        onClick={onToggle}
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 bg-bardi-primary z-50"
        size="icon"
      >
        <MessageCircle className="h-6 w-6" />
      </Button>
    );
  }

  return (
    <div className={`fixed ${isExpanded ? 'inset-4' : 'bottom-6 right-6'} z-50 transition-all duration-300`}>
      <Card className={`${isExpanded ? 'h-full' : 'h-[600px] w-[400px]'} flex flex-col shadow-2xl border-0 bg-background/95 backdrop-blur`}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 bg-bardi-primary text-primary-foreground rounded-t-lg">
          <div className="flex items-center gap-3">
            {/* Mengubah logo di header */}
            <Avatar className="h-8 w-8">
              <AvatarImage src={bardiLogo} alt="BARDI" />
              <AvatarFallback>
                <Bot className="h-4 w-4" />
              </AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-semibold text-sm">BARDI Assistant</h3>
              <p className="text-xs opacity-90">Online</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              onClick={onExpandToggle}
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-primary-foreground hover:bg-white/20"
            >
              {isExpanded ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            </Button>
            <Button
              onClick={onToggle}
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-primary-foreground hover:bg-white/20"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Messages Area */}
        <ScrollArea ref={scrollAreaRef} className="flex-1 p-4">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {message.sender === 'bot' && (
                  <Avatar className="h-8 w-8 mt-1">
                    {/* Mengubah logo untuk pesan bot */}
                    <AvatarImage src={bardiLogo} alt="BARDI" />
                    <AvatarFallback className="bg-bardi-primary text-primary-foreground">
                      <Bot className="h-4 w-4" />
                    </AvatarFallback>
                  </Avatar>
                )}
                <div
                  className={`max-w-[80%] px-4 py-2 rounded-2xl ${
                    message.sender === 'user'
                      ? 'bg-chat-user-bubble text-white' // Ubah warna bubble pengguna
                      : 'bg-chat-bot-bubble text-chat-bot-bubble-foreground'
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                  <p className="text-xs opacity-70 mt-1">
                    {message.timestamp.toLocaleTimeString('id-ID', { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </p>
                </div>
                {message.sender === 'user' && (
                  <Avatar className="h-8 w-8 mt-1">
                    <AvatarFallback className="bg-bardi-primary text-primary-foreground">
                      <User className="h-4 w-4" />
                    </AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))}
            
            {isTyping && (
              <div className="flex gap-3 justify-start">
                <Avatar className="h-8 w-8 mt-1">
                  <AvatarImage src={bardiLogo} alt="BARDI" />
                  <AvatarFallback className="bg-bardi-primary text-primary-foreground">
                    <Bot className="h-4 w-4" />
                  </AvatarFallback>
                </Avatar>
                <div className="bg-chat-bot-bubble px-4 py-2 rounded-2xl">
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

        {/* Quick Replies */}
        <div className="px-4 pb-2">
          <div className="flex flex-wrap gap-2">
            {quickReplies.map((reply) => (
              <Badge
                key={reply.label}
                variant="outline"
                className="cursor-pointer hover:bg-accent hover:text-accent-foreground transition-colors"
                onClick={() => handleQuickReply(reply.value)}
              >
                {reply.label}
              </Badge>
            ))}
          </div>
        </div>

        {/* Input Area */}
        <div className="p-4 border-t">
          <div className="flex gap-2">
            <Button
              onClick={handleFileUpload}
              variant="outline"
              size="icon"
              className="shrink-0"
            >
              <Upload className="h-4 w-4" />
            </Button>
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ketik pesan Anda..."
              className="flex-1"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage(inputValue);
                }
              }}
            />
            <Button
              onClick={() => handleSendMessage(inputValue)}
              className="shrink-0 bg-bardi-primary hover:bg-bardi-primary/90"
              size="icon"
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
        </div>
      </Card>
    </div>
  );
}