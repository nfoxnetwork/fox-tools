# Fox Tools

社内プロジェクト向けの React ユーティリティライブラリです。

## インストール

```bash
yarn add https://github.com/nfoxnetwork/fox-tools
```

## 使用方法

### 基本的なインポート

```tsx
import { useHelloWorld } from "@nfoxnetwork/fox-tools";
```

### useHelloWorld

コンソールに "Hello World from fox-tools!" を表示するシンプルなフックです。

**概要**: コンポーネントがマウントされた時に、開発コンソールにメッセージを出力します。

**使用例**:

```tsx
import React from "react";
import { useHelloWorld } from "@nfoxnetwork/fox-tools";

const App = () => {
  // コンポーネントマウント時にコンソールメッセージを表示
  useHelloWorld();

  return (
    <div>
      <h1>Fox Tools Example</h1>
      <p>ブラウザの開発者ツールのコンソールを確認してください</p>
    </div>
  );
};

export default App;
```

**型定義**:

```typescript
useHelloWorld(): void
```

**動作**:

- コンポーネントのマウント時（useEffect の初回実行時）にコンソールメッセージを表示
- 依存配列は空配列なので、一度だけ実行されます
- 戻り値はありません（void）

**注意点**:

- このフックは開発・デバッグ用途を想定しています
- プロダクション環境では適切にログレベルを管理してください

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
