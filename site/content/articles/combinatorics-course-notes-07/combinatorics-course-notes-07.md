---
title: 第 7 讲：偏序集上的莫比乌斯反演与 combinatorial species
date: 2026-10-16
tags:
category: mathematics/combinatorics/combinatorics-course-notes
order: 7
---

# 第 7 讲

## 7.1 偏序集上的莫比乌斯反演

**定义 7.1（偏序集）**：偏序集（partially ordered set，poset）是一个二元组 $(P,\leqslant)$，其中 $P$ 是集合，$\leqslant$ 是 $P$ 上满足下列公理的二元关系：

- **自反性**：对所有 $a\in P$，有 $a\leqslant a$。
- **反对称性**：若 $a\leqslant b$ 且 $b\leqslant a$，则 $a=b$。
- **传递性**：若 $a\leqslant b$ 且 $b\leqslant c$，则 $a\leqslant c$。

若对任意 $a,b\in P$，必有 $a\leqslant b$ 或 $b\leqslant a$，则称该关系为**全序**（或**线序**）。否则称为非全序偏序；原文此处称其为 “strictly a partial order”。

**定义 7.2（区间与局部有限性）**：设 $(P,\leqslant)$ 是偏序集。

- **区间**：若 $x,y\in P$ 且 $x\leqslant y$，区间 $[x,y]$ 定义为集合

$$
[x,y]=\{z\in P:x\leqslant z\leqslant y\}.
$$

- **局部有限**：若对所有满足 $x\leqslant y$ 的 $x,y\in P$，区间 $[x,y]$ 都是有限集（即 $|[x,y]|<\infty$），则称偏序集 $(P,\leqslant)$ 是局部有限的。

**例 7.3**：$(\mathbb{Z},\leqslant)$ 是局部有限偏序集，而 $(\mathbb{Q},\leqslant)$ 不是。

定义所有区间组成的集合 $\operatorname{Int}P:=\{[x,y]:x\leqslant y\}$。

**注 7.4**：按约定，若 $x\not\leqslant y$，则认为区间 $[x,y]$ 是空集。

**注 7.5**：考虑集合 $P=\{x,y,z\}$ 及其上的关系 $x\leqslant x$、$y\leqslant y$、$z\leqslant z$（自反性），以及 $x\leqslant y$、$x\leqslant z$。这满足偏序集的三条公理。然而，$y\not\leqslant z$ 且 $z\not\leqslant y$。因此 $y$ 与 $z$ 不可比较，这说明偏序集不一定是全序集。

**定义 7.6（关联代数）**：设 $P$ 是局部有限偏序集，$K$ 是交换环。$P$ 的关联代数（incidence algebra），记作 $K[\operatorname{Int}P]$（或 $I(P)$），是所有函数 $f:\operatorname{Int}P\to K$ 组成的集合。为方便起见，将记号扩张到 $P\times P$，定义

$$
f(a,b):=\begin{cases}
f([a,b]),&a\leqslant b,\\
0,&a\not\leqslant b.
\end{cases}
$$

代数运算定义如下：

- **数乘**：对 $c\in K$，$(cf)(a,b):=c\cdot f(a,b)$。
- **加法**：$(f+g)(a,b):=f(a,b)+g(a,b)$。
- **乘法（卷积）**：$(fg)(a,b):=\sum_{a\leqslant c\leqslant b}f(a,c)g(c,b)$。

**例 7.7**：设 $P$ 是链 $1\leqslant 2\leqslant\cdots\leqslant n$。考虑 $n=3$ 的情形。$K[\operatorname{Int}P]$ 中的元素 $f$ 可表示为上三角矩阵：

$$
f\rightsquigarrow
\begin{bmatrix}
f(1,1)&f(1,2)&f(1,3)\\
0&f(2,2)&f(2,3)\\
0&0&f(3,3)
\end{bmatrix}.
$$

**例 7.8**：考虑偏序集 $P=\{x,y,z\}$，其中 $x\leqslant y$、$x\leqslant z$（并包含自反关系）。按 $(x,y,z)$ 的顺序排列元素，其矩阵表示为

$$
f\rightsquigarrow
\begin{bmatrix}
f(x,x)&f(x,y)&f(x,z)\\
0&f(y,y)&0\\
0&0&f(z,z)
\end{bmatrix}.
$$

注意，$(y,z)$ 和 $(z,y)$ 位置上的元素为 $0$，因为 $y$ 与 $z$ 不可比较。

**定义 7.9（标准模）**：定义标准（左）模 $K[P]$ 为映射 $K[P]:=\{f:P\to K\}$ 的集合。关联代数中元素 $\alpha\in K[\operatorname{Int}P]$ 在向量 $f\in K[P]$ 上的作用定义为

$$
(\alpha\cdot f)(x):=\sum_{x\leqslant y}\alpha(x,y)f(y).
$$

**注 7.10**：$K[P]$ 也可以看成右模，其作用为

$$
(f\cdot\alpha)(x):=\sum_{y\leqslant x}f(y)\alpha(y,x).
$$

关联代数的单位元是函数 $\delta$，定义为 $\delta(x,y):=[x=y]$。在矩阵表示中，它对应单位矩阵：

$$
\delta\rightsquigarrow\begin{bmatrix}
1&&&\\
&1&&\\
&&\ddots&\\
&&&1
\end{bmatrix}=I.
$$

**命题 7.11（可逆性）**：设 $\alpha\in K[\operatorname{Int}P]$。则 $\alpha$ 可逆（即 $\alpha^{-1}$ 存在）当且仅当对所有 $x\in P$，$\alpha(x,x)\in K^\times$（即 $\alpha(x,x)$ 是 $K$ 中的单位）。

*证明*：$(\Rightarrow)$ 若 $\alpha^{-1}$ 存在，则 $(\alpha\alpha^{-1})(x,x)=\delta(x,x)=1$。展开乘积得

$$
\sum_{x\leqslant c\leqslant x}\alpha(x,c)\alpha^{-1}(c,x)
=\alpha(x,x)\alpha^{-1}(x,x)=1.
$$

因此 $\alpha(x,x)$ 在 $K$ 中可逆。

$(\Leftarrow)$ 我们递归构造逆元。对于右逆 $\beta$（满足 $\alpha\beta=\delta$），定义

$$
\beta(x,y)=\begin{cases}
\alpha(x,x)^{-1},&x=y,\\
-\alpha(y,y)^{-1}\displaystyle\sum_{x\leqslant z<y}\alpha(x,z)\beta(z,y),&x<y.
\end{cases}
$$

对于左逆 $\gamma$（满足 $\gamma\alpha=\delta$），定义

$$
\gamma(x,y)=\begin{cases}
\alpha(x,x)^{-1},&x=y,\\
-\alpha(x,x)^{-1}\displaystyle\sum_{x<z\leqslant y}\gamma(x,z)\alpha(z,y),&x<y.
\end{cases}
$$

在局部有限偏序集中，上述和均为有限和，因而这些函数定义良好。由于关联代数满足结合律，左逆和右逆相等（$\beta=\gamma=\alpha^{-1}$）。注意：以上两条递推式照原文抄录；按本节所定义的卷积乘法展开，它们与括号中标明的左右逆关系似有指标错位。此处保留原式，不擅自改写。$\square$

**例 7.12（Zeta 函数与莫比乌斯函数）**：关联代数 $K[\operatorname{Int}P]$ 中的 Zeta 函数 $\zeta$ 定义为

$$
\zeta(x,y):=\begin{cases}
1,&x\leqslant y,\\
0,&\text{其他情形}.
\end{cases}
$$

由于 $\zeta(x,x)=1$ 可逆，$\zeta^{-1}$ 存在。定义莫比乌斯函数 $\mu:=\zeta^{-1}$。它满足递推关系：

- $\mu(x,x)=1$。
- 若 $x<y$，则 $\sum_{x\leqslant z\leqslant y}\mu(x,z)=0\quad\Longrightarrow\quad\mu(x,y)=-\sum_{x\leqslant z<y}\mu(x,z)$。

- 类似地，$\mu(x,y)=-\displaystyle\sum_{x<z\leqslant y}\mu(z,y)$。

**例 7.13（线序）**：设 $P=(\mathbb{N},\leqslant)$ 为标准线序。

- 对所有 $x\leqslant y$，$\zeta(x,y)=1$。
- 莫比乌斯函数为

$$
\mu(x,y)=\begin{cases}
1,&x=y,\\
-1,&x=y-1,\\
0,&\text{其他情形}.
\end{cases}
$$

**定义 7.14（积偏序集）**：设 $P_1,P_2$ 是偏序集。在集合 $P_1\times P_2$ 上定义关系

$$
(x_1,x_2)\leqslant(y_1,y_2)
\quad\Longleftrightarrow\quad
x_1\leqslant_{P_1}y_1\text{ 且 }x_2\leqslant_{P_2}y_2,
$$

得到积偏序集 $P_1\times P_2$。若 $\alpha\in K[\operatorname{Int}P_1]$ 且 $\beta\in K[\operatorname{Int}P_2]$，它们的张量积 $\alpha\otimes\beta\in K[\operatorname{Int}(P_1\times P_2)]$ 定义为

$$
(\alpha\otimes\beta)((x_1,x_2),(y_1,y_2)):=\alpha(x_1,y_1)\beta(x_2,y_2).
$$

**性质**：$\mu_{P_1\times P_2}=\mu_{P_1}\otimes\mu_{P_2}$。

**例 7.15（布尔代数）**：布尔代数 $(2^S,\subseteq)$ 同构于 $|S|$ 个长度为 $1$ 的链 $2^{\{s\}}$ 的直积：

$$
(2^S,\subseteq)\cong\prod_{s\in S}(2^{\{s\}},\subseteq).
$$

对于单元素集合对应的链 $C_2=(\{\varnothing,\{s\}\},\subseteq)$，有 $\mu(\varnothing,\varnothing)=1$、$\mu(\varnothing,\{s\})=-1$。因此，对于积偏序，若 $X\subseteq Y\subseteq S$，则

$$
\mu(X,Y)=\prod_{s\in Y\setminus X}(-1)=(-1)^{|Y|-|X|}.
$$

**例 7.16（数论莫比乌斯函数）**：考虑整除偏序集 $D_n=(\{d:d\mid n\},\mid)$。

由素因数分解可得一个序同构。若 $n=p_1^{k_1}\cdots p_r^{k_r}$，则

$$
D_n\cong C_{k_1+1}\times\cdots\times C_{k_r+1},
$$

其中 $C_m$ 是链 $0\leqslant1\leqslant\cdots\leqslant m-1$。关联代数中的莫比乌斯函数与经典数论莫比乌斯函数 $\mu_{\mathrm{NT}}$ 的关系为

$$
\mu(x,y)=\mu_{\mathrm{NT}}\!\left(\frac{y}{x}\right).
$$

利用积公式，

$$
\mu(x,y)=\prod_{i=1}^{r}\mu_{\mathrm{chain}}\bigl(\operatorname{val}_{p_i}(x),\operatorname{val}_{p_i}(y)\bigr).
$$

由于当 $b=a+1$ 时 $\mu_{\mathrm{chain}}(a,b)=-1$，而当 $b>a+1$ 时 $\mu_{\mathrm{chain}}(a,b)=0$，由此得到经典定义：

$$
\mu_{\mathrm{NT}}(n)=\begin{cases}
(-1)^r,&n\text{ 是 }r\text{ 个互异素数的乘积（即无平方因子）},\\
0,&n\text{ 有平方素因子}.
\end{cases}
$$

**定理 7.17（莫比乌斯反演公式）**：设 $P$ 是局部有限偏序集，且 $f,g:P\to K$。

1. **右求和**：

$$
g(x)=\sum_{x\leqslant y}\alpha(x,y)f(y)
\quad\Longleftrightarrow\quad
f(x)=\sum_{x\leqslant y}\alpha^{-1}(x,y)g(y).
$$

2. **左求和**：

$$
g(x)=\sum_{y\leqslant x}f(y)\alpha(y,x)
\quad\Longleftrightarrow\quad
f(x)=\sum_{y\leqslant x}g(y)\alpha^{-1}(y,x).
$$

**例 7.18（莫比乌斯反演的应用）**：

- **容斥原理（PIE）**：取 $P=(2^S,\subseteq)$、$\alpha=\zeta$、$\alpha^{-1}=\mu$，则

$$
g(A)=\sum_{A\subseteq B}f(B)
\quad\Longleftrightarrow\quad
f(A)=\sum_{A\subseteq B}(-1)^{|B|-|A|}g(B).
$$

- **数论**：取 $P=(\mathbb{Z}_{>0},\mid)$、$\alpha=\zeta$、$\alpha^{-1}=\mu$，则

$$
g(n)=\sum_{d\mid n}f(d)
\quad\Longleftrightarrow\quad
f(n)=\sum_{d\mid n}\mu(n/d)g(d).
$$

**例 7.19（二项式反演）**：考虑 $P=(\mathbb{N},\leqslant)$。令 $\alpha(x,y)=\binom{y}{x}$。可以验证，$\alpha^{-1}(x,y)=(-1)^{y-x}\binom{y}{x}$。反演公式为

$$
g(n)=\sum_{k=0}^{n}\binom{n}{k}f(k)
\quad\Longleftrightarrow\quad
f(n)=\sum_{k=0}^{n}(-1)^{n-k}\binom{n}{k}g(k).
$$

**注 7.20（链的计数）**：Zeta 函数的幂有组合解释：

- $\zeta^k(x,y)$ 计数从 $x$ 到 $y$ 长度为 $k$ 的多重链：

$$
x=z_0\leqslant z_1\leqslant\cdots\leqslant z_k=y.
$$

- $(\zeta-\delta)^k(x,y)$ 计数从 $x$ 到 $y$ 长度为 $k$ 的链（所有不等式均为严格不等式）：

$$
x=z_0<z_1<\cdots<z_k=y.
$$

## 7.2 Combinatorial species 导论

**结构**：设 $X$ 是有限集。记 $F[X]$ 为定义在 $X$ 上的所有 $F$-结构组成的集合。

**例 7.21**：设 $X=\{1,2,3\}$。

1. 令 $F$ 表示由集合划分构成的 species（species of partitions）。$F[X]$ 是 $X$ 的所有集合划分组成的集合：

$$
F[X]=\{123,\;12\amalg3,\;13\amalg2,\;23\amalg1,\;1\amalg2\amalg3\}.
$$

2. 令 $F$ 表示由含两个元素的子集构成的 species（species of 2-element subsets），则

$$
F[X]=\bigl\{\{1,2\},\{1,3\},\{2,3\}\bigr\}.
$$

3. 令 $F$ 表示由置换构成的 species（species of permutations），则

$$
F[X]=\{(1)(2)(3),(12)(3),(13)(2),(23)(1),(123),(132)\}.
$$

对于双射 $\sigma:X\xrightarrow{\sim}Y$，存在相应的双射 $F[\sigma]:F[X]\xrightarrow{\sim}F[Y]$，满足

$$
F[\operatorname{id}_X]=\operatorname{id}_{F[X]},
\qquad
F[\sigma\circ\tau]=F[\sigma]\circ F[\tau].
$$

记：

- **FinSet**：有限集范畴。
- **FinSet$^{\times}$**：以有限集为对象、以双射为态射的范畴。

**定义 7.22**：species 是一个函子 $F:\mathrm{FinSet}^{\times}\longrightarrow\mathrm{FinSet}^{\times}$（或取值于 $\mathrm{FinSet}$ 或 $\mathrm{Set}$）。

**注 7.23**：

1. 有时也将 species 定义为反变函子。
2. 若存在自然同构 $F\Rightarrow G$，则称 $F\cong G$。也就是说，存在一族双射 $\alpha_X:F[X]\to G[X]$，使下图交换：

```tikz {embedFontCss=true}
\begin{tikzcd}
F[X] \arrow[r, "{\alpha_X}"] \arrow[d, "{F[\sigma]}"'] & G[X] \arrow[d, "{G[\sigma]}"] \\
F[Y] \arrow[r, "{\alpha_Y}"] & G[Y]
\end{tikzcd}
```

3. $\operatorname{Aut}X\curvearrowright F[X]$（$X$ 的自同构群作用在 $F[X]$ 上）。
4. $F[n]:=F[[n]]$，其中 $[n]=\{1,2,\ldots,n\}$。

**定义 7.24**：设 $F$ 是一个 species。$F$ 的生成级数为

$$
F(z):=\sum_{n=0}^{\infty}|F[n]|\frac{z^n}{n!}.
$$

**定义 7.25**：原文称下式为 $F$ 的 isotype generating series（IGS）：

$$
\widetilde{F}(z):=\sum_{n=0}^{\infty}|F[n]/\operatorname{Aut}[n]|z^n.
$$

**例 7.26**：

1. **$E$：集合的 species（species of sets）。** $E[X]:=\{X\}$。

$$
E(z)=\sum_{n=0}^{\infty}\frac{z^n}{n!}=e^z,
\qquad
\widetilde{E}(z)=\sum_{n=0}^{\infty}z^n=\frac{1}{1-z}.
$$

2. **$\varepsilon$：以底集元素为结构的 species（species of elements）。** $\varepsilon[X]:=X$。

$$
\varepsilon(z)=\sum_{n=0}^{\infty}n\frac{z^n}{n!}=ze^z,
\qquad
\widetilde{\varepsilon}(z)=\sum_{n\geqslant0}(z^n-[n=0])=\frac{z}{1-z}.
$$

注意，若 $n=0$，则 $\varepsilon[\varnothing]=\varnothing$。

3. **$Z$：单元素集的 species（species of singletons）。**

$$
\begin{gathered}
Z[X]=\begin{cases}
\{X\},&|X|=1,\\
\varnothing,&\text{其他情形}.
\end{cases}
\\
Z(z)=\sum_{n=0}^{\infty}[n=1]\frac{z^n}{n!}=z,
\qquad
\widetilde{Z}(z)=\sum_{n=0}^{\infty}[n=1]z^n=z.
\end{gathered}
$$

4. **$I$：仅当底集为空时有一个结构的 species**（原文称 *characteristic of the empty set*）。

$$
I[X]=\begin{cases}
\{X\},&X=\varnothing,\\
\varnothing,&\text{其他情形}.
\end{cases}
\qquad
I(z)=1,
\qquad
\widetilde{I}(z)=1.
$$

5. **$O$：空 species**（empty species；void）。

$$
O[X]=\varnothing,
\qquad
O(z)=0,
\qquad
\widetilde{O}(z)=0.
$$

6. **Lin：species of linear orders（线序的 species）。**

$$
\mathrm{Lin}[X]=\{X\text{ 上的所有线序}\},
\qquad
\mathrm{Lin}(z)=\sum_{n=0}^{\infty}n!\frac{z^n}{n!}=\frac{1}{1-z},
\qquad
\widetilde{\mathrm{Lin}}(z)=\sum_{n=0}^{\infty}z^n=\frac{1}{1-z}.
$$

7. **Perm：置换的 species（species of permutations）。**

$$
\begin{gathered}
\mathrm{Perm}[X]:=\{X\text{ 上的所有置换}\},
\qquad
\mathrm{Perm}(z)=\sum_{n=0}^{\infty}n!\frac{z^n}{n!}=\frac{1}{1-z},
\\
\widetilde{\mathrm{Perm}}(z)=\sum_{n=0}^{\infty}p(n)z^n
=\prod_{k=1}^{\infty}\frac{1}{1-z^k}.
\end{gathered}
$$

注：置换在重标作用下的轨道对应于 $S_n$ 中的共轭类，而共轭类由循环类型确定，也就是由 $n$ 的整数分拆确定。

8. **Cyc：cyclic order 对应的 species。**

$$
\mathrm{Cyc}(z)=-\ln(1-z),
\qquad
\widetilde{\mathrm{Cyc}}(z)=\frac{z}{1-z}.
$$

若 $n=0$，则 $\mathrm{Cyc}[\varnothing]=\varnothing$。

9. **$P$：子集的 species（species of subsets）。** $P[X]=2^X$。

$$
P(z)=e^{2z},
\qquad
\widetilde{P}(z)=\frac{1}{(1-z)^2}.
$$
