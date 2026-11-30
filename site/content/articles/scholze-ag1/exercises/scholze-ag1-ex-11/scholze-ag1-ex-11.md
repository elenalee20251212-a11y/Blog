---
title: "代数几何 I：习题单 11"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag1-ex-11
category: mathematics/algebraic-geometry/scholze-ag1
order: 40
---

# 习题单 11（2017-01-17 交）

令 $X$ 是域 $k$ 上的有限型概形。如果 $k$-有理点 $x\in X(k)$ 的切空间

$$
T_xX:=\operatorname{Hom}_k(\mathfrak{m}_{X,x}/\mathfrak{m}_{X,x}^2,k)
$$

的维数等于 $\mathcal{O}_{X,x}$ 的克鲁尔维数，则称 $x$ 是 $X$ 的光滑点。这里 $\mathfrak{m}_{X,x}\subseteq\mathcal{O}_{X,x}$ 表示极大理想。

**习题 1（4 分）**：令 $k$ 是一个域，令 $X$ 是一个定义在 $k$ 上、维数至多为 $1$ 的正规有限型概形。证明每个 $x\in X(k)$ 都是 $X$ 的光滑点。

**习题 2（4 分）**：令 $k$ 是代数闭域，令 $f\in k[x,y]$ 是满足 $f(0,0)=0$ 的非零多项式。写成

$$
f=f_r+f_{r+1}+\cdots+f_n+\cdots，
$$

其中 $f_n$ 是 $n$ 次齐次多项式且 $f_r\neq0$。令

$$
X:=V(f)\subseteq\mathbb{A}^2_k，\qquad Z:=V(f_r)\subseteq\mathbb{A}^2_k。
$$

1. 证明 $f_r=l_1\cdots l_r$，其中 $l_i\in k[x,y]$ 是一次齐次多项式。推出 $Z$ 是若干条直线的并。
2. 证明 $X$ 在 $(0,0)$ 处光滑，当且仅当 $r=1$。
3. 解 Hartshorne《Algebraic Geometry》中的习题 I.5.1。（$X(k)$ 中的非光滑点也称为奇点。）

注：代数簇 $Z$ 称为 $X$ 在 $(0,0)$ 处的“切锥”。

**习题 3（4 分）**：

1. 令 $R$ 是正规整环，令 $G$ 是一个群，并假设 $G$ 通过环同态作用在 $R$ 上。证明环

   $$
   R^G:=\{r\in R\mid gr=r\text{ 对所有 }g\in G\}
   $$

   也是正规整环。
2. 令 $k$ 是特征不为 $2$ 的域。证明锥

   $$
   X:=V(f)\subseteq\mathbb{A}^3_k，\qquad f(x,y,z):=xy-z^2\in k[x,y,z]
   $$

   是正规整环，并且点 $(0,0,0)\in X(k)$ 不是光滑点。

**习题 4（4 分）**：令 $k$ 是一个域，令 $X$ 是定义在 $k$ 上的有限型概形，令 $x\in X(k)$ 是一个 $k$-有理点。

1. 证明 $T_xX$ 自然双射于如下态射的集合：

   $$
   g:\operatorname{Spec}(k[\varepsilon]/\varepsilon^2)\longrightarrow X，
   $$

   且满足 $g|_{\operatorname{Spec}(k)}=x$。
2. 假设 $X=V(f_1,\ldots,f_r)\subseteq\mathbb{A}^n_k$，并写 $x=(x_1,\ldots,x_n)\in X(k)$。定义 $x$ 处的 Jacobi 矩阵 $J_x\in k^{r\times n}$ 为 $r\times n$ 矩阵

   $$
   J_x:=\begin{pmatrix}
   \frac{\partial f_1}{\partial X_1}(x_1,\ldots,x_n)&\cdots&\frac{\partial f_1}{\partial X_n}(x_1,\ldots,x_n)\\
   \vdots&\ddots&\vdots\\
   \frac{\partial f_r}{\partial X_1}(x_1,\ldots,x_n)&\cdots&\frac{\partial f_r}{\partial X_n}(x_1,\ldots,x_n)
   \end{pmatrix}，
   $$

   其中

   $$
   \frac{\partial f}{\partial X_i}:=\sum_{j_1,\ldots,j_n}j_i a_{j_1,\ldots,j_n}X_1^{j_1}\cdots X_i^{j_i-1}\cdots X_n^{j_n}
   $$

   表示多项式

   $$
   f=\sum_{j_1,\ldots,j_n}a_{j_1,\ldots,j_n}X_1^{j_1}\cdots X_n^{j_n}\in k[X_1,\ldots,X_n]
   $$

   的第 $i$ 个偏导数。令 $d:=\dim\mathcal{O}_{X,x}$ 是局部环的克鲁尔维数。证明 $x$ 是光滑点，当且仅当 $J_x$ 的秩为 $n-d$。

