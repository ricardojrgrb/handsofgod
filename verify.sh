#!/bin/bash

echo "🙏 HANDS OF GOD TERMINAL - VERIFICAÇÃO DIVINA"
echo "=============================================="

# Verificar se estamos na pasta correta
if [ ! -f "package.json" ]; then
    echo "❌ Erro: Execute este script na pasta raiz do projeto"
    exit 1
fi

# Verificar Node.js
echo "🔍 Verificando Node.js..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js não encontrado. Instale o Node.js primeiro."
    exit 1
fi

NODE_VERSION=$(node -v)
echo "✅ Node.js: $NODE_VERSION"

# Verificar npm
echo "🔍 Verificando npm..."
if ! command -v npm &> /dev/null; then
    echo "❌ npm não encontrado. Instale o npm primeiro."
    exit 1
fi

NPM_VERSION=$(npm -v)
echo "✅ npm: $NPM_VERSION"

# Verificar dependências do backend
echo "🔍 Verificando backend..."
cd backend

if [ ! -d "node_modules" ]; then
    echo "⚠️  Instalando dependências do backend..."
    npm install
fi

echo "🏗️  Compilando backend..."
if npm run build; then
    echo "✅ Backend compilado com sucesso"
else
    echo "❌ Erro na compilação do backend"
    exit 1
fi

cd ..

# Verificar dependências do frontend
echo "🔍 Verificando frontend..."
cd frontend

if [ ! -d "node_modules" ]; then
    echo "⚠️  Instalando dependências do frontend..."
    npm install
fi

echo "🏗️  Compilando frontend..."
if npm run build; then
    echo "✅ Frontend compilado com sucesso"
else
    echo "❌ Erro na compilação do frontend"
    exit 1
fi

cd ..

echo ""
echo "🎉 VERIFICAÇÃO DIVINA COMPLETA!"
echo "================================"
echo ""
echo "✨ Todos os sistemas estão funcionando corretamente!"
echo ""
echo "🚀 Para iniciar o desenvolvimento:"
echo "   Terminal 1: cd backend && npm run dev"
echo "   Terminal 2: cd frontend && npm run dev"
echo ""
echo "🌐 URLs:"
echo "   Backend API:  http://localhost:3000"
echo "   Frontend:     http://localhost:3000"
echo ""
echo "🙏 Hands of God Terminal está pronto para iluminar o mundo!"