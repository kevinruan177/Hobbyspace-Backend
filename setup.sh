#!/bin/bash

# Script para configurar o TopicLoop Backend

echo "🚀 TopicLoop Backend - Setup Script"
echo "===================================="
echo ""

# Verificar se Node.js está instalado
if ! command -v node &> /dev/null; then
    echo "❌ Node.js não está instalado. Por favor, instale Node.js primeiro."
    exit 1
fi

echo "✅ Node.js detectado: $(node --version)"
echo ""

# Verificar se npm está instalado
if ! command -v npm &> /dev/null; then
    echo "❌ npm não está instalado. Por favor, instale npm primeiro."
    exit 1
fi

echo "✅ npm detectado: $(npm --version)"
echo ""

# Instalar dependências
echo "📦 Instalando dependências..."
npm install
if [ $? -ne 0 ]; then
    echo "❌ Erro ao instalar dependências"
    exit 1
fi
echo "✅ Dependências instaladas com sucesso"
echo ""

# Verificar se arquivo .env existe
if [ ! -f .env ]; then
    echo "⚠️  Arquivo .env não encontrado"
    echo "📋 Criando arquivo .env a partir de .env.example..."
    cp .env.example .env
    echo "✅ Arquivo .env criado"
    echo "⚠️  IMPORTANTE: Edite o arquivo .env com suas configurações de banco de dados"
    echo ""
else
    echo "✅ Arquivo .env encontrado"
fi

# Gerar cliente Prisma
echo "🔧 Gerando cliente Prisma..."
npm run prisma:generate
if [ $? -ne 0 ]; then
    echo "❌ Erro ao gerar cliente Prisma"
    exit 1
fi
echo "✅ Cliente Prisma gerado com sucesso"
echo ""

echo "🎉 Setup completo!"
echo ""
echo "📝 Próximos passos:"
echo "1. Configure o banco de dados em .env"
echo "2. Execute: npm run migrate (para criar tabelas)"
echo "3. Execute: npm run dev (para iniciar o servidor)"
echo ""
