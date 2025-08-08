# Fox Tools

社内プロジェクト向けの React ユーティリティライブラリです。

## インストール

```bash
yarn add https://github.com/your-org/fox-tools
```

## 使用方法

### useHelloWorld

コンソールに "Hello World from fox-tools!" を表示するシンプルなフックです。

```tsx
import React from "react";
import { useHelloWorld } from "@company/fox-tools";

const App = () => {
  useHelloWorld();

  return (
    <div>
      <h1>Fox Tools Example</h1>
      <p>コンソールを確認してください</p>
    </div>
  );
};

export default App;
```

## 開発

### セットアップ

```bash
yarn install
```

### ビルド

```bash
yarn build
```

### 開発モード

```bash
yarn dev
```

### バージョン管理

#### 初回リリース

```bash
yarn release:first
```

#### 通常のリリース（自動で patch/minor/major を判定）

```bash
yarn release
```

#### 手動でバージョンタイプを指定

```bash
yarn release:patch  # 1.0.0 → 1.0.1 (バグ修正)
yarn release:minor  # 1.0.0 → 1.1.0 (新機能)
yarn release:major  # 1.0.0 → 2.0.0 (破壊的変更)
```

#### コミットメッセージの書き方

- `feat: 新機能を追加` (minor bump)
- `fix: バグを修正` (patch bump)
- `feat!: 破壊的変更` または `BREAKING CHANGE:` (major bump)
- `docs: ドキュメント更新`
- `refactor: リファクタリング`

## ライセンス

UNLICENSED (社内専用)
