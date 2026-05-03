import React from "react";
import { motion } from "framer-motion";
import { Activity, Terminal, ArrowRight, MessageCircle, Send, Bot, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-[100dvh] w-full bg-background flex flex-col items-center justify-center p-6 relative overflow-hidden">
      
      {/* Background glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[100px] pointer-events-none" />

      <motion.div 
        className="w-full max-w-2xl z-10 space-y-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        
        {/* Header / Status */}
        <div className="flex flex-col items-center text-center space-y-4">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, type: "spring", bounce: 0.5 }}
            className="relative"
          >
            <div className="w-20 h-20 bg-card border border-card-border rounded-2xl flex items-center justify-center shadow-xl shadow-primary/10">
              <Bot className="w-10 h-10 text-primary" />
            </div>
            {/* Online Indicator */}
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-background rounded-full flex items-center justify-center">
              <div className="w-4 h-4 bg-[#10B981] rounded-full relative">
                <div className="absolute inset-0 bg-[#10B981] rounded-full animate-ping opacity-75" />
              </div>
            </div>
          </motion.div>

          <div className="space-y-2">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
              HelloBot
            </h1>
            <div className="flex items-center justify-center space-x-2 text-muted-foreground">
              <Activity className="w-4 h-4 text-[#10B981]" />
              <span className="font-medium text-[#10B981]">Systems Online</span>
              <span>•</span>
              <span>v1.0.4</span>
            </div>
          </div>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="p-6 h-full border-card-border bg-card/50 backdrop-blur-sm flex flex-col space-y-4">
              <div className="flex items-center space-x-3 text-primary">
                <Terminal className="w-5 h-5" />
                <h2 className="font-semibold tracking-wide uppercase text-sm">Active Rules</h2>
              </div>
              <div className="flex-1 flex items-center justify-center py-4">
                <div className="flex items-center space-x-3 bg-background/50 px-4 py-3 rounded-xl border border-border/50">
                  <span className="font-mono text-sm font-medium text-foreground">"hello"</span>
                  <ArrowRight className="w-4 h-4 text-muted-foreground" />
                  <span className="font-mono text-sm font-medium text-primary">"welcome"</span>
                </div>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card className="p-6 h-full border-card-border bg-card/50 backdrop-blur-sm flex flex-col space-y-4">
              <div className="flex items-center space-x-3 text-primary">
                <Activity className="w-5 h-5" />
                <h2 className="font-semibold tracking-wide uppercase text-sm">Purpose</h2>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                A streamlined greeting protocol bot. It monitors incoming messages and responds instantly with a welcoming acknowledgment. No complex menus, no heavy payloads—just reliable, instantaneous greetings.
              </p>
              <div className="flex items-center space-x-2 text-xs font-medium text-foreground">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                <span>Zero latency</span>
                <CheckCircle2 className="w-4 h-4 text-primary ml-2" />
                <span>Always on</span>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Action Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card className="p-8 border-primary/20 bg-gradient-to-b from-card/80 to-card shadow-lg shadow-primary/5 text-center flex flex-col items-center space-y-6 relative overflow-hidden">
            
            <div className="space-y-2 z-10">
              <h3 className="text-2xl font-bold">Ready to interact</h3>
              <p className="text-muted-foreground max-w-sm mx-auto">
                Open Telegram, start a chat with the bot, and send the activation command to verify operations.
              </p>
            </div>

            <div className="flex items-center space-x-2 z-10">
              <Button size="lg" className="gap-2 text-base px-8 font-semibold" onClick={() => window.open('https://telegram.org', '_blank')}>
                <Send className="w-5 h-5" />
                Open Telegram
              </Button>
            </div>

            {/* Decorative background element */}
            <MessageCircle className="absolute -right-8 -bottom-8 w-48 h-48 text-primary/5 rotate-12 pointer-events-none" />
          </Card>
        </motion.div>

      </motion.div>
    </div>
  );
}
