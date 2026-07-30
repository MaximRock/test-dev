{
  description = "Node.js development environment";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-26.05";
  };

  outputs =
    { self, nixpkgs }:
    let
      systems = [
        "x86_64-linux"
        "aarch64-linux"
        "x86_64-darwin"
        "aarch64-darwin"
      ];
      forAllSystems = f: nixpkgs.lib.genAttrs systems (system: f nixpkgs.legacyPackages.${system});
    in
    {
      devShells = forAllSystems (pkgs: {
        default = pkgs.mkShell {
          buildInputs = with pkgs; [
            nodejs_latest
            git
            rsync
            ansible
          ];

          NODE_ENV = "development";

          shellHook = ''
            export PATH="$PWD/node_modules/.bin:$PATH"

            echo "🚀 Node.js окружение"
            echo "Node.js: $(node --version)"
            echo "npm: $(npm --version)"
            echo "ansible: $(ansible --version | head -1)"
            echo ""

            if [ ! -f "package.json" ]; then
              echo "📦 Проект не инициализирован. Создаём Astro + Tailwind..."
              npx create-astro@latest temp --template with-tailwindcss --install --no-git --skip-houston

              rsync -a --ignore-existing temp/ .
              rm -rf temp

              echo "✅ Проект создан. Запусти: npm run dev"
            elif [ ! -d "node_modules" ]; then
              echo "📦 Установка зависимостей..."
              npm install
              echo "✅ Готово. Запусти: npm run dev"
            else
              echo "✅ Проект готов. Команды:"
              echo "   npm run dev     — запуск dev-сервера"
              echo "   npm run build   — сборка"
            fi
          '';
        };
      });
    };
}
