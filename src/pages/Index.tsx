import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';
import { MessageCircle, ArrowRight } from 'lucide-react';

const Index = () => {

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background font-inter">
      {/* Header */}
      <header className="border-b bg-background/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">B</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">PT BARDI Solusi Otomasi</h1>
                <p className="text-sm text-muted-foreground">Smart Automation Solutions</p>
              </div>
            </div>
            <Badge variant="outline" className="bg-accent/10 text-accent border-accent/20">
              AI Assistant
            </Badge>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Selamat Datang di <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">BARDI</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Solusi otomasi cerdas untuk rumah dan bisnis Anda. Konsultasikan kebutuhan Anda dengan AI Assistant kami.
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🏠</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Smart Home</h3>
              <p className="text-muted-foreground text-sm">
                Sistem otomasi rumah pintar dengan kontrol terpusat untuk kenyamanan maksimal.
              </p>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="h-12 w-12 bg-secondary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🔒</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Keamanan</h3>
              <p className="text-muted-foreground text-sm">
                Sistem keamanan terintegrasi dengan monitoring real-time dan notifikasi instant.
              </p>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="h-12 w-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">⚡</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">IoT Solutions</h3>
              <p className="text-muted-foreground text-sm">
                Perangkat IoT canggih untuk monitoring dan kontrol jarak jauh yang efisien.
              </p>
            </Card>
          </div>
        </div>

        {/* CTA Section */}
        <div className="max-w-2xl mx-auto">
          <Card className="p-8 bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/20">
            <div className="text-center">
              <h3 className="text-2xl font-bold mb-4">Butuh Bantuan?</h3>
              <p className="text-muted-foreground mb-6">
                Tim AI Assistant BARDI siap membantu Anda 24/7 untuk konsultasi produk, instalasi, 
                garansi, dan dukungan teknis. Mulai percakapan dengan asisten AI kami sekarang.
              </p>
              
              <div className="flex flex-wrap justify-center gap-3 mb-6">
                <Badge variant="secondary">Konsultasi Produk</Badge>
                <Badge variant="secondary">Panduan Instalasi</Badge>
                <Badge variant="secondary">Dukungan Teknis</Badge>
                <Badge variant="secondary">Informasi Garansi</Badge>
              </div>

              <Link to="/chat">
                <Button className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-primary-foreground px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
                  <MessageCircle className="h-5 w-5 mr-2" />
                  Mulai Chat dengan BARDI Assistant
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t bg-primary/5 mt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <p className="text-muted-foreground">
              © 2024 PT BARDI Solusi Otomasi. Semua hak dilindungi.
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              Powered by BARDI AI Assistant - Konsultasi cerdas untuk solusi otomasi terbaik
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;