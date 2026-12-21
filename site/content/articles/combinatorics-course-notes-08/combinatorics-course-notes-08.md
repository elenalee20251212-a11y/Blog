---
title: 第 8 讲：伯恩赛德引理、循环指标与 species 构造
date: 2026-10-16
tags:
category: mathematics/combinatorics/combinatorics-course-notes
order: 8
---

# 第 8 讲

回顾：combinatorial species 是函子 $F:\mathrm{FinSet}^{\times}\to\mathrm{FinSet}^{\times}$，它将有限集 $X$ 映为 $F[{X}]$，并将双射 $\sigma:X\to Y$ 映为双射 $F[\sigma]:F[{X}]\to F[{Y}]$。我们定义了与 $F$ 相关的两个级数：

- **生成函数**：$F(z):=\displaystyle\sum_{n=0}^{\infty}|F[n]|\frac{z^n}{n!}$。
- 原文称 isotype series（IGS）：按重标作用下的同构类计数，$\widetilde{F}(z):=\displaystyle\sum_{n=0}^{\infty}|F[n]/S_n|z^n$。

回顾伯恩赛德引理：

**引理 8.1（伯恩赛德引理）**：设有限群 $G$ 作用在有限集 $X$ 上。记 $X/G$ 为 $G$-轨道的集合，则

$$
|X/G|=\frac{1}{|G|}\sum_{g\in G}|X^g|,
$$

其中 $X^g=\{x\in X\mid g\cdot x=x\}$ 是被 $g$ 固定的点所成的集合。

*证明*：用两种方式计算集合 $S=\{(g,x)\in G\times X\mid g\cdot x=x\}$。

首先，对 $g\in G$ 求和，得到 $|S|=\sum_{g\in G}|X^g|$。其次，对 $x\in X$ 求和，得到 $|S|=\sum_{x\in X}|G_x|$，其中 $G_x$ 是 $x$ 的稳定子群。

现在将 $X$ 分解成互不相交的轨道：$X=\coprod_{i=1}^{k}\Omega_i$，其中 $k=|X/G|$。按轨道分组，上述关于 $x$ 的求和为

$$
\sum_{x\in X}|G_x|=\sum_{i=1}^{k}\sum_{x\in\Omega_i}|G_x|.
$$

由轨道-稳定子定理，对任意 $x\in\Omega_i$，有 $|\Omega_i|\cdot|G_x|=|G|$，故 $|G_x|=\dfrac{|G|}{|\Omega_i|}$。于是内层求和为

$$
\sum_{x\in\Omega_i}|G_x|
=\sum_{x\in\Omega_i}\frac{|G|}{|\Omega_i|}
=|\Omega_i|\cdot\frac{|G|}{|\Omega_i|}
=|G|.
$$

代回可得

$$
\sum_{g\in G}|X^g|=\sum_{i=1}^{k}|G|=|X/G|\cdot|G|.
$$

两边除以 $|G|$，即得 $|X/G|=\dfrac{1}{|G|}\sum_{g\in G}|X^g|$。$\square$

> 一个证明可以考虑: 考虑 $G$ 的表示 $V=\mathbb{Q}[{X}]$ 的特征标 $\chi:g\to \operatorname{Tr}(g)$ , 则由于 $\frac{1}{|G|}\sum g$ 是 $V\to V^G$ 的投影, 因此 $\frac{1}{|G|}\sum \chi(g)=\dim V^G$ , 而每个轨道上这一投影都是常值映射, 因此 $\dim V^G=|X/G|$ ; 另一方面, 考虑 $X$ 中元素作为 $V$ 的一组基, $\frac{1}{|G|}\sum g$ 的迹是 $\frac{1}{|G|}\sum_g |X^g|$

## 8.1 循环指标级数

回顾：双射 $\sigma:X\xrightarrow{\sim}X$ 诱导出双射 $F[\sigma]:F[{X}]\xrightarrow{\sim}F[{X}]$。

**例 8.2**：令 $\mathrm{Par}$ 表示集合划分这一 species。设 $X=\{1,2,3\}$。集合划分为

$$
F[3]=\{123,\;12\amalg3,\;13\amalg2,\;23\amalg1,\;1\amalg2\amalg3\}.
$$

考虑置换 $\sigma=(12):\{1,2,3\}\xrightarrow{\sim}\{1,2,3\}$。记 $F[{X}]^{\sigma}:=\{x\in F[{X}]\mid F[\sigma](x)=x\}$ 为固定点集合，并以 $|F[{X}]^{\sigma}|$ 表示其基数。当 $\sigma=(12)$ 时，固定点为

$$
F[3]^{(12)}=\{123,\;12\amalg3,\;1\amalg2\amalg3\}.
$$

注：$1\amalg23$ 被映为 $2\amalg13$，所以它不是固定点。

**定义 8.3**：置换 $\sigma$ 的**循环类型**是一个序列 $t=(t_1,t_2,\ldots)$，其中 $t_i$ 表示 $\sigma$ 中长度为 $i$ 的循环个数。

**定义 8.4**：species $F$ 的**循环指标级数**是变量 $z_1,z_2,\ldots$ 的形式幂级数：

$$
Z_F(z_1,z_2,\ldots)
:=\sum_{n=0}^{\infty}\frac{1}{n!}\sum_{\sigma\in S_n}
|F[n]^{\sigma}|z_1^{t_1(\sigma)}z_2^{t_2(\sigma)}\cdots,
$$

其中 $(t_1(\sigma),t_2(\sigma),\ldots)$ 是 $\sigma$ 的循环类型。

**定理 8.5**：

1. $F(z)=Z_F(z,0,0,\ldots)$。
2. $\widetilde{F}(z)=Z_F(z,z^2,z^3,\ldots)$。

*证明*：

1. 令 $z_k=0$（$k\geqslant2$），只有满足 $t_2=t_3=\cdots=0$ 的项保留下来。这意味着 $\sigma=\operatorname{id}$（循环类型为 $t=(n,0,\ldots)$）。因此

$$
\begin{aligned}
Z_F(z,0,0,\ldots)
&=\sum_{n=0}^{\infty}\frac{1}{n!}|F[n]^{\operatorname{id}}|z^n\\
&=\sum_{n=0}^{\infty}\frac{1}{n!}|F[n]|z^n
=F(z).
\end{aligned}
$$

2. 代入 $z_k=z^k$。注意 $\sum_k k\cdot t_k=n$，所以

$$
\left.z_1^{t_1}z_2^{t_2}\cdots\right|_{z_k=z^k}
=z^{1\cdot t_1}z^{2\cdot t_2}\cdots
=z^{\sum_k kt_k}=z^n.
$$

于是级数变为

$$
\begin{aligned}
Z_F(z,z^2,\ldots)
&=\sum_{n=0}^{\infty}\frac{1}{n!}\sum_{\sigma\in S_n}|F[n]^{\sigma}|z^n\\
&=\sum_{n=0}^{\infty}\frac{1}{n!}
\left(\sum_{\sigma\in S_n}|F[n]^{\sigma}|\right)z^n.
\end{aligned}
$$

由伯恩赛德引理，$\dfrac{1}{n!}\sum_{\sigma\in S_n}|F[n]^{\sigma}|=|F[n]/S_n|$。因此

$$
Z_F(z,z^2,\ldots)
=\sum_{n=0}^{\infty}|F[n]/S_n|z^n
=\widetilde{F}(z).
$$

**例 8.6**：
1. $Z_O(z_1,z_2,\ldots)=0$
2. $Z_I(z_1,z_2,\ldots)=1$
3. $Z_Z(z_1,z_2,\ldots)=z_1$
4. $Z_{\mathrm{Lin}}(z_1,z_2,\ldots)=\displaystyle\sum_{n\geqslant0}z_1^n=\dfrac{1}{1-z_1}$ （只有 $\sigma=\operatorname{id}$ 会固定线序）
5. $Z_{\mathrm{Perm}}(z_1,z_2,\ldots)=\displaystyle\prod_{k=1}^{\infty}\dfrac{1}{1-z_k}$（每个循环型对应的 $z_1^{t_1}z_2^{t_2}\cdots$ 对应的置换是共轭类轨道, 而 $|F[n]^{\sigma}|$ 则是稳定子大小, 与 $n!$ 抵消.. ）

> 更一般的, 对$$Z_F(z_1,z_2,\ldots)=\sum_{n=0}^{\infty}\frac{1}{n!}\sum_{\sigma\in S_n}|F[n]^{\sigma}|z_1^{t_1(\sigma)}z_2^{t_2(\sigma)}\cdots$$来自相同共轭类的 $\sigma$ 具有相同循环型, 对应的单项式相同, 这样的单项式总共有 $n!/C_{\mathsf{S}_n}(\sigma)$ 个 ( $C$ 是中心化子 ) , 因此$$Z_F(z_1, z_2, \dots) = \sum_{n=0}^{\infty} \sum_{\lambda \vdash n} \frac{\vert{}F[n]^{\sigma_\lambda}\vert{}}{\vert{}C_{S_n}(\sigma_\lambda)\vert{}}\, z_1^{t_1(\lambda)} z_2^{t_2(\lambda)} \cdots$$

6. $Z_E(z_1,z_2,\ldots)=\exp\!\left(\displaystyle\sum_{k=1}^{\infty}\dfrac{z_k}{k}\right)$（回忆 $E[{X}]=\{X\}$）

> 此时 $|C_{\mathsf{S}_n}(\sigma_\lambda)|=\prod_j j^{t_j} (t_j!)$ , 因为共轭会把 $j$-循环恰好保序的映到另一个 $j$-循环. 代入上面的公式立即得到上式.

7. $Z_{\varepsilon}(z_1,z_2,\ldots)=z_1\exp\!\left(\displaystyle\sum_{k=1}^{\infty}\dfrac{z_k}{k}\right)$（回忆 $\varepsilon[{X}]=X$）

> 此时 $|F[n]^{\sigma}|=t_1(\sigma)$ , 因此 $Z_{\varepsilon}$ 是 $Z_E$ 被 $z_1 \frac{\partial }{\partial z_1}$ 作用的结果

**注 8.7**：固定点数 $|F[n]^{\sigma}|$ 仅取决于 $\sigma$ 的循环类型。对任一循环类型为 $t$ 的置换 $\sigma$，记该数为 $|F[n]^t|$。将 $Z_F$ 按循环类型而非置换求和，可得

$$
\begin{aligned}
Z_F(z_1,z_2,\ldots)
&=\sum_{n=0}^{\infty}\frac{1}{n!}\sum_{\substack{\sigma\in S_n\\\text{循环类型 }t}}
|F[n]^{\sigma}|z_1^{t_1}z_2^{t_2}\cdots\\
&=\sum_{\text{所有循环类型 }t}\frac{1}{n!}
\bigl(\#\{\sigma\in S_n\text{ 的循环类型为 }t\}\bigr)
|F[n]^t|z_1^{t_1}z_2^{t_2}\cdots.
\end{aligned}
$$

利用循环类型为 $t$ 的置换个数公式 $\#\{\sigma\}=\frac{n!}{\prod_k k^{t_k}t_k!}$，得到下式，其中对每个循环类型 $t=(t_1,t_2,\ldots)$，$n=\sum_{k\geqslant1}kt_k$：

$$
Z_F(z_1,z_2,\ldots)
=\sum_{t_1,t_2,\ldots}|F[n]^t|
\prod_{k=1}^{\infty}\frac{z_k^{t_k}}{k^{t_k}t_k!}.
$$

## 8.2 species 的构造

**定义 8.8（和）**：两个 species 的和定义为其结构的不交并：

$$
(F+G)[X]:=F[X]\amalg G[X].
$$

换言之，$X$ 上的一个 $(F+G)$-结构要么是 $F$-结构，要么是 $G$-结构。

**例 8.9**：

$$
\mathrm{Graph}=1+\mathrm{Graph}^{\mathrm{conn}}+\mathrm{Graph}^{\mathrm{disconn}}.
$$

这里，$1$ 表示仅在空集上有一个结构的 species（即空图）。

**定义 8.10（标量乘法）**：对非负整数 $n$，定义

$$
(n\cdot F)[X]:=\coprod_{i=1}^{n}F[X].
$$

这表示取 species $F$ 的 $n$ 个副本。

**定义 8.11（限制）**：将 $F$ 限制在基数为 $n$ 的集合上，定义为

$$
F_n[X]:=\begin{cases}
F[X],&|X|=n,\\
\varnothing,&\text{其他情形}.
\end{cases}
$$

**例 8.12**：令 $E_n$ 表示仅在含 $n$ 个元素的底集上有一个结构的 species：

$$
E_n[X]:=\begin{cases}
\{X\},&|X|=n,\\
\varnothing,&\text{其他情形}.
\end{cases}
$$

**定义 8.13**：species $F$ 的非空部分 $F_+$ 定义为

$$
F_+[X]:=\begin{cases}
F[X],&|X|\geqslant1,\\
\varnothing,&\text{其他情形}.
\end{cases}
$$

**定义 8.14（乘积）**：两个 species 的乘积通过划分底集定义：

$$
(F\cdot G)[X]:=\coprod_{X=X_1\amalg X_2}F[X_1]\times G[X_2],
$$

其中 $\times$ 表示笛卡儿积。

**例 8.15**：$\mathrm{Perm}=E\cdot\mathrm{Der}$，其中 $\mathrm{Der}$ 是错排对应的 species。

**定义 8.16（复合／代入）**：设 $G[\varnothing]=\varnothing$。species $F$ 与 $G$ 的复合定义为

$$
(F\circ G)[X]
:=\coprod_{f:X\twoheadrightarrow Y}
\left(\prod_{y\in Y}G[f^{-1}(y)]\right)\times F[Y].
$$

这里的不交并遍历从 $X$ 到某个集合 $Y$ 的所有满射 $f$。

**定义 8.17（导数）**：species 的导数定义为

$$
F'[X]:=F[X\amalg\{*\}].
$$

**定义 8.18（pointing）**：这一构造定义为

$$
F^{\bullet}[X]:=F[X]\times X.
$$

**定理 8.19（和的生成函数）**：

1. $(F+G)(z)=F(z)+G(z)$。
2. $\widetilde{(F+G)}(z)=\widetilde{F}(z)+\widetilde{G}(z)$。
3. $Z_{F+G}(z_1,\ldots)=Z_F(z_1,\ldots)+Z_G(z_1,\ldots)$。

**例 8.20**：

1. $E=E_{\mathrm{even}}+E_{\mathrm{odd}}$ . 生成函数（GS）：$e^z=\cosh(z)+\sinh(z)$。isotype series（IGS）：$\dfrac{1}{1-z}=\dfrac{1}{1-z^2}+\dfrac{z}{1-z^2}$。
2. $F=\displaystyle\sum_{n\geqslant0}F_n$。此外，$F=F_{\mathrm{even}}+F_{\mathrm{odd}}=F_0+F_+$。
3. $\mathrm{Perm}=\displaystyle\sum_{k\geqslant0}\mathrm{Perm}^{[k]}$，其中 $\mathrm{Perm}^{[k]}$ 是恰有 $k$ 个循环的置换的 species。
4. $\mathrm{Par}=\displaystyle\sum_{k\geqslant0}\mathrm{Par}^{[k]}$，其中 $\mathrm{Par}^{[k]}$ 是将底集划分成 $k$ 个非空子集的 species。
5. $P=\displaystyle\sum_{k\geqslant0}P^{[k]}$，其中 $P^{[k]}$ 是由底集中含 $k$ 个元素的子集构成的 species。

**定理 8.21（乘积的生成函数）**：

1. $(F\cdot G)(z)=F(z)\cdot G(z)$。
2. $\widetilde{(F\cdot G)}(z)=\widetilde{F}(z)\cdot\widetilde{G}(z)$。
3. $Z_{F\cdot G}=Z_F\cdot Z_G$。

**例 8.22**：

1. $\mathrm{Perm}=E\cdot\mathrm{Der}$。生成函数：$\dfrac{1}{1-z}=e^z\cdot\mathrm{Der}(z)$，故 $\mathrm{Der}(z)=\dfrac{e^{-z}}{1-z}$。isotype series：$\displaystyle\prod_{k=1}^{\infty}\frac{1}{1-z^k}=\frac{1}{1-z}\widetilde{\mathrm{Der}}(z)$。
2. $P=E\cdot E$。从组合上看，$Y\subseteq X$ 对应于分解 $Y\amalg(X\setminus Y)$。生成函数：$P(z)=e^z\cdot e^z=e^{2z}$。
3. $P^{[k]}=E_k\cdot E$。从组合上看，$P^{[k]}[{X}]$ 中的一个结构由一个含 $k$ 个元素的子集 $Y$ 及其补集 $X\setminus Y$ 给出，其中 $Y\in E_k[Y]$，而 $X\setminus Y\in E[X\setminus Y]$。生成函数：$P^{[k]}(z)=\dfrac{z^k}{k!}e^z$。
4. **Comp：composition species。** $\mathrm{Comp}^{[k]}$ 表示这样的结构：将底集划分成 $k$ 个非空子集，并把这些子集排成有序组。$\mathrm{Comp}=\displaystyle\sum_{k\geqslant0}\mathrm{Comp}^{[k]}$，且其结构满足 $\mathrm{Comp}^{[k]}=(E_+)^k$。生成函数：$\mathrm{Comp}^{[k]}(z)=(e^z-1)^k$。
5. $\mathrm{Lin}=1+Z\cdot\mathrm{Lin}$。生成函数：$\mathrm{Lin}(z)=1+z\mathrm{Lin}(z)$，故 $\mathrm{Lin}(z)=\dfrac{1}{1-z}$。
6. 令 $B$ 表示二叉树对应的 species。递归结构为 $B=1+B\cdot Z\cdot B$。生成函数满足 $B(z)=1+zB(z)^2$，故

$$
B(z)=\frac{1-\sqrt{1-4z}}{2z}.
$$

**定理 8.23（复合）**：

1. $(F\circ G)(z)=F(G(z))$。
2. $\widetilde{(F\circ G)}(z)=Z_F\bigl(\widetilde{G}(z),\widetilde{G}(z^2),\ldots\bigr)$。
3. $Z_{F\circ G}=Z_F\circ Z_G$（plethystic substitution）。

**定义 8.24（plethystic substitution）**：设 $f,g\in\mathbb{C}[[z_1,z_2,\ldots]]$。$f$ 与 $g$ 的 plethystic 代入定义为

$$
(f\circ g)(z_1,z_2,\ldots)=f(g_1,g_2,\ldots),
$$

其中 $g_k=g(z_k,z_{2k},z_{3k},\ldots)$。特化取 $z_i=z^i$ 时，$g_k=g(z^k,z^{2k},\ldots)=\widetilde{g}(z^k)$。

**注 8.25（特化的推导）**：回顾，isotype series（IGS）由循环指标级数（CIS）给出：$\widetilde{G}(t)=Z_G(t,t^2,t^3,\ldots)$。在 plethystic 代入的定义中，$g_k=Z_G(z_k,z_{2k},z_{3k},\ldots)$。在特化 $z_i=z^i$ 下，$Z_G$ 的变量变为

$$
z_k\mapsto z^k,\qquad z_{2k}\mapsto z^{2k}=(z^k)^2,\qquad z_{3k}\mapsto z^{3k}=(z^k)^3,\qquad\ldots
$$

因此，$g_k$ 变为 $Z_G(z^k,(z^k)^2,\ldots)$，这正是 $\widetilde{G}(z^k)$ 的定义。

**例 8.26**：$\mathrm{Comp}=\mathrm{Lin}\circ E_+$。

**推论 8.27**：

- **生成函数（GS）**：$\mathrm{Comp}(z)=\dfrac{1}{1-z}\circ(e^z-1)=\dfrac{1}{2-e^z}$。

- **isotype series（IGS）**：

$$
\begin{aligned}
\widetilde{\mathrm{Comp}}(z)
&=\widetilde{\mathrm{Lin}\circ E_+}(z)
=\frac{1}{1-\widetilde{E_+}(z)}\\
&=\frac{1}{1-\frac{z}{1-z}}
=\frac{1-z}{1-2z}.
\end{aligned}
$$

- **循环指标级数（CIS）**：

$$
Z_{\mathrm{Comp}}=Z_{\mathrm{Lin}}\circ Z_{E_+}
=\frac{1}{1-Z_{E_+}}.
$$

集合的 species（species of sets）的循环指标级数为 $Z_E=\exp\!\left(\sum_{k\geqslant1}\dfrac{z_k}{k}\right)$。由于 $E=1+E_+$，非空集合对应的 species 的循环指标级数为

$$
Z_{E_+}=Z_E-1=\exp\!\left(\sum_{k\geqslant1}\frac{z_k}{k}\right)-1.
$$

注：由于 $Z_{\mathrm{Lin}}=(1-z_1)^{-1}$ 只依赖于 $z_1$，plethystic 代入简化为将 $z_1$ 替换成 $Z_{E_+}$。

**例 8.28**：$\mathrm{Par}=E\circ E_+$（集合划分）。

- **生成函数（GS）**：$\mathrm{Par}(z)=E(E_+(z))=\exp(e^z-1)$。
- **isotype series（IGS）**：集合划分的同构类型对应于整数分拆，因此

$$
\widetilde{\mathrm{Par}}(z)=\prod_{k\geqslant1}\frac{1}{1-z^k}.
$$

- **循环指标级数（CIS）**：

$$
Z_{\mathrm{Par}}=Z_E\circ Z_{E_+}
=\exp\!\left(\sum_{k\geqslant1}\frac{1}{k}
\left(\exp\!\left(\sum_{j\geqslant1}\frac{z_{kj}}{j}\right)-1\right)\right).
$$

*证明*：利用复合的 IGS 公式 $\widetilde{E\circ E_+}(z)=Z_E\bigl(\widetilde{E_+}(z),\widetilde{E_+}(z^2),\ldots\bigr)$，得到

$$
\begin{aligned}
\widetilde{\mathrm{Par}}(z)
&=\exp\!\left(\sum_{k\geqslant1}\frac{\widetilde{E_+}(z^k)}{k}\right)\\
&=\exp\!\left(\sum_{k\geqslant1}\frac{1}{k}\sum_{j\geqslant1}(z^k)^j\right)
\quad\left(\text{因为 }\widetilde{E_+}(t)=\sum_{j\geqslant1}t^j\right)\\
&=\exp\!\left(\sum_{k\geqslant1}\sum_{j\geqslant1}\frac{z^{kj}}{k}\right).
\end{aligned}
$$

另一方面，将乘积公式展开可得

$$
\prod_{m\geqslant1}\frac{1}{1-z^m}
=\exp\!\left(\sum_{m\geqslant1}\ln\frac{1}{1-z^m}\right)
=\exp\!\left(\sum_{m\geqslant1}\sum_{i\geqslant1}\frac{z^{mi}}{i}\right).
$$

交换指标 $k\leftrightarrow i$、$j\leftrightarrow m$ 后，两个指数相同，故等式成立。$\square$

**定义 8.29（连通 species）**：与 $F$ 相关联的连通 species 记为 $F^{\mathrm{conn}}$；若其存在，则它满足

$$
F=E\circ F^{\mathrm{conn}}.
$$

**定理 8.30**：

1. $\log F(z)=F^{\mathrm{conn}}(z)$。
2. $\log\widetilde{F}(z)=\displaystyle\sum_{k\geqslant1}\frac{1}{k}\widetilde{F^{\mathrm{conn}}}(z^k)$。
3. $\log Z_F(z)=\displaystyle\sum_{k\geqslant1}\frac{1}{k}Z_{F^{\mathrm{conn}}}(z_k,z_{2k},z_{3k},\ldots)$。

**例 8.31**：

1. $\mathrm{Graph}=E\circ\mathrm{Graph}^{\mathrm{conn}}$。
2. $\mathrm{Par}_{\mathrm{conn}}=E_+$。
3. $\mathrm{Perm}_{\mathrm{conn}}=\mathrm{Cyc}$。
