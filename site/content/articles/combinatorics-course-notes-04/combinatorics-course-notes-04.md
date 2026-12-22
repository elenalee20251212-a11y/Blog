---
title: 线性递推与指数生成函数
date: 2026-10-16
tags:
category: mathematics/combinatorics/combinatorics-course-notes
order: 4
---

# 第 4 讲

## 4.1 $\mathbb{C}[n]$ 上的一元线性递推

**定义 4.1**：考虑递推关系 $f_{n+1}=\sum_{k=0}^{\infty}a_k(n)f_{n-k}$，其中系数 $a_k(n)\in\mathbb{C}[n]$ 是关于 $n$ 的多项式。将这些多项式按下降阶乘基展开：$$a_k(n)=\sum_{j=0}^{\infty}a_{j,k}(n-k)^{\underline{j}},\qquad a_{j,k}\in\mathbb{C}.$$

我们使用下降阶乘基，是因为它便于在生成函数一侧进行微分：$$D^j\sum_n c_nz^n=\sum_n c_n n^{\underline{j}} z^{n-j}.$$

设 $F(z)=\sum_{n=0}^{\infty}f_nz^n$ 为普通生成函数。递推关系左端对应于

$$
\sum_{n=0}^{\infty}f_{n+1}z^n=z^{-1}(F(z)-f_0).
$$

对于右端，注意 $(n-k)^{\underline j} f_{n-k}$ 对应于 $z^k(z^jD^j)F(z)$ 中 $z^n$ 的系数。具体地，

$$
[z^n]z^{j+k}D^jF(z)=[z^{n-k-j}]\sum_m f_m m^{\underline j} z^{m-j}=f_{n-k}(n-k)^{\underline j}.
$$

代入 $a_k(n)$ 的展开，得到关于 $F(z)$ 的线性微分方程：

$$
z^{-1}(F(z)-f_0)\approx\sum_{j=0}^{\infty}\left(\sum_{k=0}^{\infty}a_{j,k}z^k\right)z^jD^jF(z).
$$

这里用 $\approx$ 表示该方程在对初始条件或边界项作调整的意义下成立。因此，$F(z)$ 通常可以写成如下形式：

$$
F(z)=\frac{g(z)}{1-z\sum_{k=0}^{\infty}a_{0,k}z^k+\cdots},
$$

其中 $g(z)$ 是由初始值决定的某个多项式或函数。

**例 4.2（电话数）**：设 $y_n$ 是 $[n]$ 上的对合数，即满足 $\pi^2=\operatorname{id}$ 的置换数。该数列满足递推关系

$$
y_{n+1}=y_n+ny_{n-1},\qquad y_0=1.
$$

我们求其普通生成函数 $Y(z)=\sum_{n\ge0}y_nz^n$ 所满足的微分方程。

**步骤 1：确定系数**。将递推式与标准形式 $f_{n+1}=\sum_k a_k(n)f_{n-k}$ 对照：

- 对于 $y_n$ 项，$k=0$，系数 $a_0(n)=1$。
- 对于 $y_{n-1}$ 项，$k=1$，系数 $a_1(n)=n$。

**步骤 2：按下降阶乘展开系数**。将 $a_k(n)$ 按 $(n-k)^{\underline j}$ 展开。

- 当 $k=0$ 时，系数为常数：

  $$
  a_0(n)=1=1\cdot n^{\underline 0}.
  $$

- 当 $k=1$ 时，系数为 $n$。我们要以 $(n-1)$ 为中心展开。利用 $n=(n-1)+1$：

  $$
  a_1(n)=n=1\cdot(n-1)^{\underline 1}+1\cdot(n-1)^{\underline 0}.
  $$

**步骤 3：应用算子对应关系**。使用对应规则 $(n-k)^{\underline j} f_{n-k}\longleftrightarrow z^k(z^jD^j)Y(z)$。

$$
\begin{aligned}
\text{左端：}\quad y_{n+1}&\longmapsto z^{-1}(Y(z)-y_0)=\frac{Y(z)-1}{z},\\
\text{右端第一项：}\quad 1\cdot y_n&\longmapsto z^0(z^0D^0)Y(z)=Y(z),\\
\text{右端第二项：}\quad ny_{n-1}&=\bigl(1\cdot(n-1)^{\underline 1}+1\cdot(n-1)^{\underline 0}\bigr)y_{n-1}\\
&\longmapsto \underbrace{1\cdot z^1(z^1D^1)Y(z)}_{\text{来自 }(n-1)^{\underline 1}}+\underbrace{1\cdot z^1(z^0D^0)Y(z)}_{\text{来自 }(n-1)^{\underline 0}}\\
&=z^2Y'(z)+zY(z).
\end{aligned}
$$

**步骤 4：微分方程**。合并各项：

$$
\frac{Y(z)-1}{z}=Y(z)+z^2Y'(z)+zY(z).
$$

两边乘以 $z$ 并整理：

$$
Y(z)-1=zY(z)+z^3Y'(z)+z^2Y(z).
$$---
title: 线性递推与指数生成函数
date: 2026-10-16
tags:
---

# 第 4 讲

## 4.1 $\mathbb{C}[n]$ 上的一元线性递推

**定义 4.1**：考虑递推关系 $f_{n+1}=\sum_{k=0}^{\infty}a_k(n)f_{n-k}$，其中系数 $a_k(n)\in\mathbb{C}[n]$ 是关于 $n$ 的多项式。将这些多项式按下降阶乘基展开：$$a_k(n)=\sum_{j=0}^{\infty}a_{j,k}(n-k)^{\underline{j}},\qquad a_{j,k}\in\mathbb{C}.$$

我们使用下降阶乘基，是因为它便于在生成函数一侧进行微分：$$D^j\sum_n c_nz^n=\sum_n c_n n^{\underline{j}} z^{n-j}.$$

设 $F(z)=\sum_{n=0}^{\infty}f_nz^n$ 为普通生成函数。递推关系左端对应于

$$
\sum_{n=0}^{\infty}f_{n+1}z^n=z^{-1}(F(z)-f_0).
$$

对于右端，注意 $(n-k)^{\underline j} f_{n-k}$ 对应于 $z^k(z^jD^j)F(z)$ 中 $z^n$ 的系数。具体地，

$$
[z^n]z^{j+k}D^jF(z)=[z^{n-k-j}]\sum_m f_m m^{\underline j} z^{m-j}=f_{n-k}(n-k)^{\underline j}.
$$

代入 $a_k(n)$ 的展开，得到关于 $F(z)$ 的线性微分方程：

$$
z^{-1}(F(z)-f_0)\approx\sum_{j=0}^{\infty}\left(\sum_{k=0}^{\infty}a_{j,k}z^k\right)z^jD^jF(z).
$$

这里用 $\approx$ 表示该方程在对初始条件或边界项作调整的意义下成立。因此，$F(z)$ 通常可以写成如下形式：

$$
F(z)=\frac{g(z)}{1-z\sum_{k=0}^{\infty}a_{0,k}z^k+\cdots},
$$

其中 $g(z)$ 是由初始值决定的某个多项式或函数。

**例 4.2（电话数）**：设 $y_n$ 是 $[n]$ 上的对合数，即满足 $\pi^2=\operatorname{id}$ 的置换数。该数列满足递推关系

$$
y_{n+1}=y_n+ny_{n-1},\qquad y_0=1.
$$

我们求其普通生成函数 $Y(z)=\sum_{n\ge0}y_nz^n$ 所满足的微分方程。

**步骤 1：确定系数**。将递推式与标准形式 $f_{n+1}=\sum_k a_k(n)f_{n-k}$ 对照：

- 对于 $y_n$ 项，$k=0$，系数 $a_0(n)=1$。
- 对于 $y_{n-1}$ 项，$k=1$，系数 $a_1(n)=n$。

**步骤 2：按下降阶乘展开系数**。将 $a_k(n)$ 按 $(n-k)^{\underline j}$ 展开。

- 当 $k=0$ 时，系数为常数：

  $$
  a_0(n)=1=1\cdot n^{\underline 0}.
  $$

- 当 $k=1$ 时，系数为 $n$。我们要以 $(n-1)$ 为中心展开。利用 $n=(n-1)+1$：

  $$
  a_1(n)=n=1\cdot(n-1)^{\underline 1}+1\cdot(n-1)^{\underline 0}.
  $$

**步骤 3：应用算子对应关系**。使用对应规则 $(n-k)^{\underline j} f_{n-k}\longleftrightarrow z^k(z^jD^j)Y(z)$。

$$
\begin{aligned}
\text{左端：}\quad y_{n+1}&\longmapsto z^{-1}(Y(z)-y_0)=\frac{Y(z)-1}{z},\\
\text{右端第一项：}\quad 1\cdot y_n&\longmapsto z^0(z^0D^0)Y(z)=Y(z),\\
\text{右端第二项：}\quad ny_{n-1}&=\bigl(1\cdot(n-1)^{\underline 1}+1\cdot(n-1)^{\underline 0}\bigr)y_{n-1}\\
&\longmapsto \underbrace{1\cdot z^1(z^1D^1)Y(z)}_{\text{来自 }(n-1)^{\underline 1}}+\underbrace{1\cdot z^1(z^0D^0)Y(z)}_{\text{来自 }(n-1)^{\underline 0}}\\
&=z^2Y'(z)+zY(z).
\end{aligned}
$$

**步骤 4：微分方程**。合并各项：

$$
\frac{Y(z)-1}{z}=Y(z)+z^2Y'(z)+zY(z).
$$

两边乘以 $z$ 并整理：

$$
Y(z)-1=zY(z)+z^3Y'(z)+z^2Y(z).
$$

将 $Y'(z)$ 项与 $Y(z)$ 项归并，得到

$$
z^3Y'(z)+(z^2+z-1)Y(z)=-1.
$$

**例 4.3（贝尔数）**：设 $B_0=1$，且 $B_{n+1}=\sum_{k=0}^{n}\binom{n}{k}B_k$。令 $B(z)=\sum_{n=0}^{\infty}B_n\frac{z^n}{n!}$ 为指数生成函数。对 $B(z)$ 求导：

$$
\begin{aligned}
DB(z)&=\sum_{n=1}^{\infty}B_n\frac{z^{n-1}}{(n-1)!}\\
&=\sum_{n=1}^{\infty}\sum_{k=0}^{n-1}\binom{n-1}{k}B_k\frac{z^{n-1}}{(n-1)!}\qquad\text{（在递推关系中令 }n\mapsto n-1\text{）}\\
&=\sum_{m=0}^{\infty}\sum_{k=0}^{m}\frac{m!}{k!(m-k)!}B_k\frac{z^m}{m!}\qquad\text{（令 }m=n-1\text{）}\\
&=\sum_{m=0}^{\infty}\sum_{k=0}^{m}\frac{B_k}{k!}\frac{z^m}{(m-k)!}\\
&=\left(\sum_{k=0}^{\infty}\frac{B_kz^k}{k!}\right)\left(\sum_{j=0}^{\infty}\frac{z^j}{j!}\right)\\
&=B(z)e^z.
\end{aligned}
$$

因此有微分方程 $B'(z)=B(z)e^z$，从而 $B'(z)/B(z)=e^z$。两边积分：

$$
\ln B(z)=e^z+C.
$$

由于 $B(0)=B_0=1$，有 $\ln(1)=e^0+C$，即 $0=1+C$，所以 $C=-1$。因此

$$
B(z)=e^{e^z-1}.
$$

现在提取系数 $B_n$：

$$
\begin{aligned}
B(z)&=e^{-1}e^{e^z}=\frac1e\sum_{k=0}^{\infty}\frac{(e^z)^k}{k!}\\
&=\frac1e\sum_{k=0}^{\infty}\frac1{k!}\sum_{n=0}^{\infty}\frac{(kz)^n}{n!}\\
&=\sum_{n=0}^{\infty}\frac{z^n}{n!}\left(\frac1e\sum_{k=0}^{\infty}\frac{k^n}{k!}\right).
\end{aligned}
$$

比较 $z^n/n!$ 的系数，得到 Dobinski 公式：

$$
B_n=\frac1e\sum_{k=0}^{\infty}\frac{k^n}{k!}.
$$

# 第 4 讲（续）

## 4.2 非线性递推

**例 4.4（卡特兰数）**：考虑卡特兰数满足的递推关系：

$$
C_0=1,\qquad C_{n+1}=\sum_{k=0}^{n}C_kC_{n-k}.
$$

令 $C(z)=\sum_{n=0}^{\infty}C_nz^n$ 为生成函数。有

$$
\begin{aligned}
C(z)&=\sum_{n=0}^{\infty}C_nz^n\\
&=1+\sum_{n=0}^{\infty}C_{n+1}z^{n+1}\\
&=1+z\sum_{n=0}^{\infty}\left(\sum_{k=0}^{n}C_kC_{n-k}\right)z^n\\
&=1+zC(z)^2.
\end{aligned}
$$

解关于 $C(z)$ 的二次方程 $zC(z)^2-C(z)+1=0$，得到

$$
C(z)=\frac{1\pm\sqrt{1-4z}}{2z}.
$$

为确定符号，考察 $z\to0$ 时的极限。由于 $C(0)=C_0=1$，必须取负号（取正号会导致 $\sim1/z$ 的奇点）。因此

$$
C(z)=\frac{1-\sqrt{1-4z}}{2z}.
$$

利用广义二项式定理 $(1+x)^\alpha=\sum_{k=0}^{\infty}\binom{\alpha}{k}x^k$，展开 $\sqrt{1-4z}$：

$$
\begin{aligned}
C(z)&=\frac1{2z}\left(1-\sum_{k=0}^{\infty}\binom{1/2}{k}(-4z)^k\right)\\
&=\frac1{2z}\left(1-\left(1+\sum_{k=1}^{\infty}\binom{1/2}{k}(-1)^k4^kz^k\right)\right)\\
&=\frac1{2z}\sum_{k=1}^{\infty}-\binom{1/2}{k}(-1)^k4^kz^k\\
&=\sum_{k=1}^{\infty}(-1)^{k+1}\binom{1/2}{k}2^{2k-1}z^{k-1}.
\end{aligned}
$$

为求 $C_n$，取 $z^n$ 的系数，即令 $k-1=n$（也就是 $k=n+1$）：

$$
C_n=[z^n]C(z)=(-1)^{n+2}\binom{1/2}{n+1}2^{2n+1}.
$$

现在化简二项式系数：

$$
\begin{aligned}
\binom{1/2}{n+1}
&=\frac{\frac12(\frac12-1)\cdots(\frac12-n)}{(n+1)!}\\
&=\frac{1}{2^{n+1}(n+1)!}\,1\cdot(-1)\cdot(-3)\cdots(-(2n-1))\\
&=\frac{(-1)^n}{2^{n+1}(n+1)!}\,1\cdot3\cdot5\cdots(2n-1)\\
&=\frac{(-1)^n}{2^{n+1}(n+1)!}\cdot\frac{(2n)!}{2^n n!}\qquad\text{（利用 }(2n-1)!!=\frac{(2n)!}{2^n n!}\text{）}\\
&=\frac{(-1)^n}{2^{2n+1}}\cdot\frac1{n+1}\binom{2n}{n}.
\end{aligned}
$$

将其代回 $C_n$ 的表达式：

$$
\begin{aligned}
C_n&=(-1)^{n+2}2^{2n+1}\left(\frac{(-1)^n}{2^{2n+1}}\cdot\frac1{n+1}\binom{2n}{n}\right)\\
&=\frac1{n+1}\binom{2n}{n}.
\end{aligned}
$$

这些数称为卡特兰数。

# 第 4 讲（续）

## 4.3 拉格朗日反演

**定义 4.5**：设 $f,g\in\mathbb{C}[[z]]$，且 $f(0)=g(0)=0$。若 $g\circ f=f\circ g=z$，则称 $g$ 是 $f$ 的复合逆。

**命题 4.6**：形式幂级数 $f$ 有复合逆，当且仅当 $f$ 中 $z$ 的系数非零。此外，复合逆唯一；若 $g$ 满足 $g\circ f=z$ 或 $f\circ g=z$ 中的任一等式，则 $g$ 就是 $f$ 的复合逆。

*证明*：假设 $g(x)=b_1x+b_2x^2+\cdots$ 满足 $f(g(x))=x$。设 $f(x)=a_1x+a_2x^2+\cdots$。于是

$$
a_1(b_1x+b_2x^2+\cdots)+a_2(b_1x+b_2x^2+\cdots)^2+\cdots=x.
$$

比较两边系数，得到无穷方程组：

$$
\begin{aligned}
a_1b_1&=1,\\
a_1b_2+a_2b_1^2&=0,\\
a_1b_3+2a_2b_1b_2+a_3b_1^3&=0,\\
&\ \vdots
\end{aligned}
$$

第一个方程有唯一解 $b_1$，当且仅当 $a_1\ne0$。随后可唯一解出第二个方程中的 $b_2$、第三个方程中的 $b_3$，依此类推。因此，$g(x)$ 存在当且仅当 $a_1\ne0$；在此情形下它唯一。其余结论来自形式幂级数在复合运算下构成的可逆元群：每个左逆或右逆都是双侧逆。$\square$

**定理 4.7（拉格朗日反演公式）**：设 $F(z)=f_1z+f_2z^2+\cdots$，其中 $f_1\ne0$。设 $G(z)=g_1z+g_2z^2+\cdots$ 是 $F$ 的复合逆，即 $F(G(z))=z$。则 $G$ 的系数由下式给出：

$$
g_n=\operatorname{Res}\left(\frac{1}{nF(z)^n}\right).
$$

**例 4.8**：回顾例 4.3 中的方程 $zC^2(z)-C(z)+1=0$。令 $W(z)=C(z)-1$。将 $C=W+1$ 代入方程，得到：

$$
z(W+1)^2-(W+1)+1=0\quad\Longrightarrow\quad z(W+1)^2=W\quad\Longrightarrow\quad z=\frac{W}{(1+W)^2}.
$$

令 $f(w)=\dfrac{w}{(1+w)^2}$。于是 $z=f(W(z))$，这意味着 $W(z)$ 是 $f(w)$ 的复合逆。对 $n\ge1$，应用拉格朗日反演公式，注意 $g_n=[z^n]W(z)=C_n$：

$$
\begin{aligned}
C_n&=\operatorname{Res}\left(\frac{1}{nf(z)^n}\right)\\
&=[z^{-1}]\frac1n\frac{(1+z)^{2n}}{z^n}\\
&=\frac1n[z^{n-1}](1+z)^{2n}\\
&=\frac1n\binom{2n}{n-1}=\frac{(2n)!}{n(n-1)!(n+1)!}=\frac1{n+1}\binom{2n}{n}.
\end{aligned}
$$

因此，我们重新得到卡特兰数。原文此处回指例 4.3；方程 $zC^2-C+1=0$ 实际出现在例 4.4，回指编号按原文保留。

**引理 4.9**：若 $w(z)$ 是形式 Laurent 级数，则：

1. $\operatorname{Res}(w'(z))=0$；
2. $w'(z)/w(z)$ 的留数等于 $w(z)$ 的赋值 $v$，即 $w(z)$ 中系数非零的 $z^v$ 项所对应的最小整数 $v$。

*证明*：

1. 设 $w(z)=\sum_{n\ge n_0}a_nz^n$。则

   $$
   w'(z)=\sum_{n\ge n_0}na_nz^{n-1}.
   $$

   $w'(z)$ 中 $z^{-1}$ 的系数来自满足 $n-1=-1$ 的项，即 $n=0$。该系数为 $0\cdot a_0=0$。因此 $\operatorname{Res}(w'(z))=0$。

2. 将 $w(z)$ 分解为 $w(z)=z^vu(z)$，其中 $u(z)\in\mathbb{C}[[z]]$ 是形式幂级数，且 $u(0)=a_v\ne0$。于是

   $$
   \frac{w'(z)}{w(z)}=\frac{vz^{v-1}u(z)+z^vu'(z)}{z^vu(z)}=vz^{-1}+\frac{u'(z)}{u(z)}.
   $$

   显然 $\operatorname{Res}(vz^{-1})=v$。还需证明 $\operatorname{Res}(u'(z)/u(z))=0$。由于 $u(0)\ne0$，$u(z)$ 在 $\mathbb{C}[[z]]$ 中可逆，因此 $1/u(z)\in\mathbb{C}[[z]]$，从而 $u'(z)/u(z)=u'(z)\cdot(1/u(z))\in\mathbb{C}[[z]]$。形式幂级数不含 $z^{-1}$ 项，故其留数为 $0$。因此

   $$
   \operatorname{Res}\left(\frac{w'(z)}{w(z)}\right)=v.
   $$

$\square$

*定理 4.7 的证明*：设 $G(w)=\sum_{k\ge1}g_kw^k$。则 $G'(w)=\sum_{k\ge1}kg_kw^{k-1}$。由于 $G$ 是 $F$ 的复合逆，$G(F(z))=z$。对两边关于 $z$ 求导并使用链式法则：

$$
1=G'(F(z))F'(z)=\sum_{k\ge1}kg_kF(z)^{k-1}F'(z).
$$

两边除以 $nF(z)^n$，并作用留数算子：

$$
\operatorname{Res}\left(\frac{1}{nF(z)^n}\right)=\operatorname{Res}\left(\sum_{k\ge1}\frac{k}{n}g_kF(z)^{k-1-n}F'(z)\right).
$$

当 $k\ne n$ 时，利用幂函数求导法则：

$$
F(z)^{k-1-n}F'(z)=\frac1{k-n}\frac{d}{dz}\left(F(z)^{k-n}\right).
$$

这是一个 Laurent 级数的全导数，根据引理 4.8.1，其留数为 $0$。当 $k=n$ 时，对应项为 $\frac{n}{n}g_n\frac{F'(z)}{F(z)}=g_n\frac{F'(z)}{F(z)}$，其贡献为

$$
g_n\operatorname{Res}\left(\frac{F'(z)}{F(z)}\right).
$$

根据引理 4.8.2，$\operatorname{Res}(F'/F)$ 等于 $F(z)$ 的赋值。由于 $F(z)=f_1z+f_2z^2+\cdots$ 且 $f_1\ne0$，该赋值为 $1$。因此

$$
\operatorname{Res}\left(\frac{1}{nF(z)^n}\right)=g_n\cdot1=g_n,
$$

即得所需公式。原文在此引用引理 4.8.1、4.8.2，而前文相应引理编号为 4.9；此处保留原文的编号差异。$\square$

# 第 4 讲（续）

## 4.4 生成函数

**定义 4.10**：设 $\{f_n\}_{n\ge0}$ 是一个复数数列。

- **普通生成函数（OGF）**定义为

  $$
  \operatorname{OGF}(z)=\sum_{n=0}^{\infty}f_nz^n.
  $$

- **指数生成函数（EGF）**定义为

  $$
  \operatorname{EGF}(z)=\sum_{n=0}^{\infty}f_n\frac{z^n}{n!}.
  $$

**例 4.11**：设对所有 $n$ 都有 $f_n=1$。

- $\operatorname{OGF}(z)=\sum_{n=0}^{\infty}z^n=\dfrac1{1-z}$。
- $\operatorname{EGF}(z)=\sum_{n=0}^{\infty}\dfrac{z^n}{n!}=e^z$。

**例 4.12**：设 $f_n=\dfrac1{(n!)^2}$。

- $\operatorname{OGF}(z)=\sum_{n=0}^{\infty}\dfrac{z^n}{(n!)^2}$，它与第一类修正贝塞尔函数有关。
- $\operatorname{EGF}(z)=\sum_{n=0}^{\infty}\dfrac{z^n}{n!(n!)^2}$。

**定义 4.13（多变量情形）**：对于双指标数列 $\{f_{m,n}\}_{m,n\ge0}$，定义：

- $\operatorname{OGF}(x,y)=\sum_{m,n}f_{m,n}x^my^n$。
- $\operatorname{EGF}(x,y)=\sum_{m,n}f_{m,n}\dfrac{x^m}{m!}\dfrac{y^n}{n!}$。
- **混合形式**：$\operatorname{EOGF}(x,y)=\sum_{m,n}f_{m,n}\frac{x^m}{m!}y^n$，且 $\operatorname{OEGF}(x,y)=\sum_{m,n}f_{m,n}x^m\frac{y^n}{n!}$。

**定义 4.14（集合的生成函数）**：

- **单变量**：对于 $S\subseteq\mathbb{N}$，令 $F(z)=\sum_{s\in S}z^s$。带权生成函数为 $F(z)=\sum_{s\in S}a_sz^s$。
- **多变量**：对于 $S_1,\ldots,S_k\subseteq\mathbb{N}$，笛卡尔积的生成函数为

  $$
  F(z_1,\ldots,z_k)=\left(\sum_{s_1\in S_1}z_1^{s_1}\right)\cdots\left(\sum_{s_k\in S_k}z_k^{s_k}\right)=\sum_{(s_1,\ldots,s_k)\in S_1\times\cdots\times S_k}z_1^{s_1}\cdots z_k^{s_k}.
  $$

- **特化**：令 $z_i=f_i(z)$，其中 $f_i(0)=0$。则

  $$
  F(z)=F(f_1(z),\ldots,f_k(z))=\sum_{(s_1,\ldots,s_k)}f_1(z)^{s_1}\cdots f_k(z)^{s_k}.
  $$

- **无穷多个变量**：对于 $S_1,S_2,\ldots\subseteq\mathbb{N}$，

  $$
  F(z_1,z_2,\ldots)=\prod_{i=1}^{\infty}\left(\sum_{s_i\in S_i}z_i^{s_i}\right)=\sum_{(s_1,s_2,\ldots)}\prod_{i=1}^{\infty}z_i^{s_i}.
  $$

**定义 4.15**：设 $\pi\in S_n$。若对所有 $i$ 都有 $\pi(i)\ne i$，则称 $\pi$ 为 $S_n$ 中的错排。用 $d_n$ 表示 $S_n$ 中错排的数目。

小的数值为：$d_0=1$、$d_1=0$、$d_2=1$、$d_3=2$。

**命题 4.16**：错排数满足递推关系

$$
d_{n+1}=n(d_n+d_{n-1}).
$$

*证明*：设 $\pi$ 是 $\{1,2,\ldots,n+1\}$ 上的一个错排。$\pi(n+1)$ 有 $n$ 种选择（可取 $\{1,\ldots,n\}$ 中任一元素 $j$）。令 $\pi(n+1)=j$，分两种情形：

- **情形 1**：$\pi(j)=n+1$。删去元素 $j$ 和 $n+1$ 后，$\pi$ 在剩下的 $n-1$ 个元素上限制为一个错排，因此有 $d_{n-1}$ 个这样的置换。
- **情形 2**：$\pi(j)\ne n+1$。设 $x$ 满足 $\pi(x)=n+1$。在 $\{1,\ldots,n\}$ 上定义错排 $\pi'$：令 $\pi'(x)=j$，且对所有 $i\in\{1,\ldots,n\}\setminus\{x\}$，令 $\pi'(i)=\pi(i)$。由于 $\pi(j)\ne n+1$，可知 $x\ne j$，因此 $\pi'(x)\ne x$。所以 $\pi'$ 确为 $n$ 个元素上的错排。这类置换有 $d_n$ 个。

合并两种情形，得到 $d_{n+1}=n(d_n+d_{n-1})$。$\square$

**使用 OGF**：令 $F(z)=\sum_{n=0}^{\infty}d_nz^n$。由递推关系 $d_{n+1}=nd_n+nd_{n-1}$，两边乘以 $z^n$ 并对 $n\ge1$ 求和：

$$
\sum_{n=1}^{\infty}d_{n+1}z^n=\sum_{n=1}^{\infty}nd_nz^n+\sum_{n=1}^{\infty}nd_{n-1}z^n.
$$

这对应于微分方程

$$
\frac{F(z)-d_0-d_1z}{z}=zF'(z)+z\bigl(zF'(z)+F(z)\bigr).
$$

利用 $d_0=1,d_1=0$，得到 $z^{-1}(F(z)-1)=zF'(z)+z^2F'(z)+zF(z)$，整理为

$$
z^2(1+z)F'(z)+(z^2-1)F(z)+1=0.
$$

这很难解.

**使用 EGF**：令 $\hat{F}(z)=\sum_{n=0}^{\infty}d_n\frac{z^n}{n!}$。递推关系可改写为：

$$
(n+1)\frac{d_{n+1}}{(n+1)!}=n\frac{d_n}{n!}+\frac{d_{n-1}}{(n-1)!}.
$$

两边乘以 $z^n$ 并求和，得到：

$$
\hat{F}'(z)=z\hat{F}'(z)+z\hat{F}(z).
$$

整理得 $(1-z)\hat{F}'(z)=z\hat{F}(z)$，即：

$$
\frac{\hat{F}'(z)}{\hat{F}(z)}=\frac{z}{1-z}=\frac{1}{1-z}-1.
$$

两边积分：

$$
\ln\hat{F}(z)=-\ln(1-z)-z+C.
$$

由于 $\hat{F}(0)=d_0=1$，可得 $C=0$。因此：

$$
\begin{aligned}
\hat{F}(z)
&=e^{-z-\ln(1-z)}=\frac{e^{-z}}{1-z}\\
&=\left(\sum_{i=0}^{\infty}\frac{(-1)^i}{i!}z^i\right)
\left(\sum_{j=0}^{\infty}z^j\right)\\
&=\sum_{n=0}^{\infty}\left(\sum_{i=0}^{n}\frac{(-1)^i}{i!}\right)z^n.
\end{aligned}
$$

比较 $z^n$ 的系数，得到 $\frac{d_n}{n!}=\sum_{i=0}^{n}\frac{(-1)^i}{i!}$。因此：

$$
d_n=n!\sum_{i=0}^{n}\frac{(-1)^i}{i!}\approx\frac{n!}{e}.
$$

将 $Y'(z)$ 项与 $Y(z)$ 项归并，得到

$$
z^3Y'(z)+(z^2+z-1)Y(z)=-1.
$$

**例 4.3（贝尔数）**：设 $B_0=1$，且 $B_{n+1}=\sum_{k=0}^{n}\binom{n}{k}B_k$。令 $B(z)=\sum_{n=0}^{\infty}B_n\frac{z^n}{n!}$ 为指数生成函数。对 $B(z)$ 求导：

$$
\begin{aligned}
DB(z)&=\sum_{n=1}^{\infty}B_n\frac{z^{n-1}}{(n-1)!}\\
&=\sum_{n=1}^{\infty}\sum_{k=0}^{n-1}\binom{n-1}{k}B_k\frac{z^{n-1}}{(n-1)!}\qquad\text{（在递推关系中令 }n\mapsto n-1\text{）}\\
&=\sum_{m=0}^{\infty}\sum_{k=0}^{m}\frac{m!}{k!(m-k)!}B_k\frac{z^m}{m!}\qquad\text{（令 }m=n-1\text{）}\\
&=\sum_{m=0}^{\infty}\sum_{k=0}^{m}\frac{B_k}{k!}\frac{z^m}{(m-k)!}\\
&=\left(\sum_{k=0}^{\infty}\frac{B_kz^k}{k!}\right)\left(\sum_{j=0}^{\infty}\frac{z^j}{j!}\right)\\
&=B(z)e^z.
\end{aligned}
$$

因此有微分方程 $B'(z)=B(z)e^z$，从而 $B'(z)/B(z)=e^z$。两边积分：

$$
\ln B(z)=e^z+C.
$$

由于 $B(0)=B_0=1$，有 $\ln(1)=e^0+C$，即 $0=1+C$，所以 $C=-1$。因此

$$
B(z)=e^{e^z-1}.
$$

现在提取系数 $B_n$：

$$
\begin{aligned}
B(z)&=e^{-1}e^{e^z}=\frac1e\sum_{k=0}^{\infty}\frac{(e^z)^k}{k!}\\
&=\frac1e\sum_{k=0}^{\infty}\frac1{k!}\sum_{n=0}^{\infty}\frac{(kz)^n}{n!}\\
&=\sum_{n=0}^{\infty}\frac{z^n}{n!}\left(\frac1e\sum_{k=0}^{\infty}\frac{k^n}{k!}\right).
\end{aligned}
$$

比较 $z^n/n!$ 的系数，得到 Dobinski 公式：

$$
B_n=\frac1e\sum_{k=0}^{\infty}\frac{k^n}{k!}.
$$

# 第 4 讲（续）

## 4.2 非线性递推

**例 4.4（卡特兰数）**：考虑卡特兰数满足的递推关系：

$$
C_0=1,\qquad C_{n+1}=\sum_{k=0}^{n}C_kC_{n-k}.
$$

令 $C(z)=\sum_{n=0}^{\infty}C_nz^n$ 为生成函数。有

$$
\begin{aligned}
C(z)&=\sum_{n=0}^{\infty}C_nz^n\\
&=1+\sum_{n=0}^{\infty}C_{n+1}z^{n+1}\\
&=1+z\sum_{n=0}^{\infty}\left(\sum_{k=0}^{n}C_kC_{n-k}\right)z^n\\
&=1+zC(z)^2.
\end{aligned}
$$

解关于 $C(z)$ 的二次方程 $zC(z)^2-C(z)+1=0$，得到

$$
C(z)=\frac{1\pm\sqrt{1-4z}}{2z}.
$$

为确定符号，考察 $z\to0$ 时的极限。由于 $C(0)=C_0=1$，必须取负号（取正号会导致 $\sim1/z$ 的奇点）。因此

$$
C(z)=\frac{1-\sqrt{1-4z}}{2z}.
$$

利用广义二项式定理 $(1+x)^\alpha=\sum_{k=0}^{\infty}\binom{\alpha}{k}x^k$，展开 $\sqrt{1-4z}$：

$$
\begin{aligned}
C(z)&=\frac1{2z}\left(1-\sum_{k=0}^{\infty}\binom{1/2}{k}(-4z)^k\right)\\
&=\frac1{2z}\left(1-\left(1+\sum_{k=1}^{\infty}\binom{1/2}{k}(-1)^k4^kz^k\right)\right)\\
&=\frac1{2z}\sum_{k=1}^{\infty}-\binom{1/2}{k}(-1)^k4^kz^k\\
&=\sum_{k=1}^{\infty}(-1)^{k+1}\binom{1/2}{k}2^{2k-1}z^{k-1}.
\end{aligned}
$$

为求 $C_n$，取 $z^n$ 的系数，即令 $k-1=n$（也就是 $k=n+1$）：

$$
C_n=[z^n]C(z)=(-1)^{n+2}\binom{1/2}{n+1}2^{2n+1}.
$$

现在化简二项式系数：

$$
\begin{aligned}
\binom{1/2}{n+1}
&=\frac{\frac12(\frac12-1)\cdots(\frac12-n)}{(n+1)!}\\
&=\frac{1}{2^{n+1}(n+1)!}\,1\cdot(-1)\cdot(-3)\cdots(-(2n-1))\\
&=\frac{(-1)^n}{2^{n+1}(n+1)!}\,1\cdot3\cdot5\cdots(2n-1)\\
&=\frac{(-1)^n}{2^{n+1}(n+1)!}\cdot\frac{(2n)!}{2^n n!}\qquad\text{（利用 }(2n-1)!!=\frac{(2n)!}{2^n n!}\text{）}\\
&=\frac{(-1)^n}{2^{2n+1}}\cdot\frac1{n+1}\binom{2n}{n}.
\end{aligned}
$$

将其代回 $C_n$ 的表达式：

$$
\begin{aligned}
C_n&=(-1)^{n+2}2^{2n+1}\left(\frac{(-1)^n}{2^{2n+1}}\cdot\frac1{n+1}\binom{2n}{n}\right)\\
&=\frac1{n+1}\binom{2n}{n}.
\end{aligned}
$$

这些数称为卡特兰数。

# 第 4 讲（续）

## 4.3 拉格朗日反演

**定义 4.5**：设 $f,g\in\mathbb{C}[[z]]$，且 $f(0)=g(0)=0$。若 $g\circ f=f\circ g=z$，则称 $g$ 是 $f$ 的复合逆。

**命题 4.6**：形式幂级数 $f$ 有复合逆，当且仅当 $f$ 中 $z$ 的系数非零。此外，复合逆唯一；若 $g$ 满足 $g\circ f=z$ 或 $f\circ g=z$ 中的任一等式，则 $g$ 就是 $f$ 的复合逆。

*证明*：假设 $g(x)=b_1x+b_2x^2+\cdots$ 满足 $f(g(x))=x$。设 $f(x)=a_1x+a_2x^2+\cdots$。于是

$$
a_1(b_1x+b_2x^2+\cdots)+a_2(b_1x+b_2x^2+\cdots)^2+\cdots=x.
$$

比较两边系数，得到无穷方程组：

$$
\begin{aligned}
a_1b_1&=1,\\
a_1b_2+a_2b_1^2&=0,\\
a_1b_3+2a_2b_1b_2+a_3b_1^3&=0,\\
&\ \vdots
\end{aligned}
$$

第一个方程有唯一解 $b_1$，当且仅当 $a_1\ne0$。随后可唯一解出第二个方程中的 $b_2$、第三个方程中的 $b_3$，依此类推。因此，$g(x)$ 存在当且仅当 $a_1\ne0$；在此情形下它唯一。其余结论来自形式幂级数在复合运算下构成的可逆元群：每个左逆或右逆都是双侧逆。$\square$

**定理 4.7（拉格朗日反演公式）**：设 $F(z)=f_1z+f_2z^2+\cdots$，其中 $f_1\ne0$。设 $G(z)=g_1z+g_2z^2+\cdots$ 是 $F$ 的复合逆，即 $F(G(z))=z$。则 $G$ 的系数由下式给出：

$$
g_n=\operatorname{Res}\left(\frac{1}{nF(z)^n}\right).
$$

**例 4.8**：回顾例 4.3 中的方程 $zC^2(z)-C(z)+1=0$。令 $W(z)=C(z)-1$。将 $C=W+1$ 代入方程，得到：

$$
z(W+1)^2-(W+1)+1=0\quad\Longrightarrow\quad z(W+1)^2=W\quad\Longrightarrow\quad z=\frac{W}{(1+W)^2}.
$$

令 $f(w)=\dfrac{w}{(1+w)^2}$。于是 $z=f(W(z))$，这意味着 $W(z)$ 是 $f(w)$ 的复合逆。对 $n\ge1$，应用拉格朗日反演公式，注意 $g_n=[z^n]W(z)=C_n$：

$$
\begin{aligned}
C_n&=\operatorname{Res}\left(\frac{1}{nf(z)^n}\right)\\
&=[z^{-1}]\frac1n\frac{(1+z)^{2n}}{z^n}\\
&=\frac1n[z^{n-1}](1+z)^{2n}\\
&=\frac1n\binom{2n}{n-1}=\frac{(2n)!}{n(n-1)!(n+1)!}=\frac1{n+1}\binom{2n}{n}.
\end{aligned}
$$

因此，我们重新得到卡特兰数。原文此处回指例 4.3；方程 $zC^2-C+1=0$ 实际出现在例 4.4，回指编号按原文保留。

**引理 4.9**：若 $w(z)$ 是形式 Laurent 级数，则：

1. $\operatorname{Res}(w'(z))=0$；
2. $w'(z)/w(z)$ 的留数等于 $w(z)$ 的赋值 $v$，即 $w(z)$ 中系数非零的 $z^v$ 项所对应的最小整数 $v$。

*证明*：

1. 设 $w(z)=\sum_{n\ge n_0}a_nz^n$。则

   $$
   w'(z)=\sum_{n\ge n_0}na_nz^{n-1}.
   $$

   $w'(z)$ 中 $z^{-1}$ 的系数来自满足 $n-1=-1$ 的项，即 $n=0$。该系数为 $0\cdot a_0=0$。因此 $\operatorname{Res}(w'(z))=0$。

2. 将 $w(z)$ 分解为 $w(z)=z^vu(z)$，其中 $u(z)\in\mathbb{C}[[z]]$ 是形式幂级数，且 $u(0)=a_v\ne0$。于是

   $$
   \frac{w'(z)}{w(z)}=\frac{vz^{v-1}u(z)+z^vu'(z)}{z^vu(z)}=vz^{-1}+\frac{u'(z)}{u(z)}.
   $$

   显然 $\operatorname{Res}(vz^{-1})=v$。还需证明 $\operatorname{Res}(u'(z)/u(z))=0$。由于 $u(0)\ne0$，$u(z)$ 在 $\mathbb{C}[[z]]$ 中可逆，因此 $1/u(z)\in\mathbb{C}[[z]]$，从而 $u'(z)/u(z)=u'(z)\cdot(1/u(z))\in\mathbb{C}[[z]]$。形式幂级数不含 $z^{-1}$ 项，故其留数为 $0$。因此

   $$
   \operatorname{Res}\left(\frac{w'(z)}{w(z)}\right)=v.
   $$

$\square$

*定理 4.7 的证明*：设 $G(w)=\sum_{k\ge1}g_kw^k$。则 $G'(w)=\sum_{k\ge1}kg_kw^{k-1}$。由于 $G$ 是 $F$ 的复合逆，$G(F(z))=z$。对两边关于 $z$ 求导并使用链式法则：

$$
1=G'(F(z))F'(z)=\sum_{k\ge1}kg_kF(z)^{k-1}F'(z).
$$

两边除以 $nF(z)^n$，并作用留数算子：

$$
\operatorname{Res}\left(\frac{1}{nF(z)^n}\right)=\operatorname{Res}\left(\sum_{k\ge1}\frac{k}{n}g_kF(z)^{k-1-n}F'(z)\right).
$$

当 $k\ne n$ 时，利用幂函数求导法则：

$$
F(z)^{k-1-n}F'(z)=\frac1{k-n}\frac{d}{dz}\left(F(z)^{k-n}\right).
$$

这是一个 Laurent 级数的全导数，根据引理 4.8.1，其留数为 $0$。当 $k=n$ 时，对应项为 $\frac{n}{n}g_n\frac{F'(z)}{F(z)}=g_n\frac{F'(z)}{F(z)}$，其贡献为

$$
g_n\operatorname{Res}\left(\frac{F'(z)}{F(z)}\right).
$$

根据引理 4.8.2，$\operatorname{Res}(F'/F)$ 等于 $F(z)$ 的赋值。由于 $F(z)=f_1z+f_2z^2+\cdots$ 且 $f_1\ne0$，该赋值为 $1$。因此

$$
\operatorname{Res}\left(\frac{1}{nF(z)^n}\right)=g_n\cdot1=g_n,
$$

即得所需公式。原文在此引用引理 4.8.1、4.8.2，而前文相应引理编号为 4.9；此处保留原文的编号差异。$\square$

# 第 4 讲（续）

## 4.4 生成函数

**定义 4.10**：设 $\{f_n\}_{n\ge0}$ 是一个复数数列。

- **普通生成函数（OGF）**定义为

  $$
  \operatorname{OGF}(z)=\sum_{n=0}^{\infty}f_nz^n.
  $$

- **指数生成函数（EGF）**定义为

  $$
  \operatorname{EGF}(z)=\sum_{n=0}^{\infty}f_n\frac{z^n}{n!}.
  $$

**例 4.11**：设对所有 $n$ 都有 $f_n=1$。

- $\operatorname{OGF}(z)=\sum_{n=0}^{\infty}z^n=\dfrac1{1-z}$。
- $\operatorname{EGF}(z)=\sum_{n=0}^{\infty}\dfrac{z^n}{n!}=e^z$。

**例 4.12**：设 $f_n=\dfrac1{(n!)^2}$。

- $\operatorname{OGF}(z)=\sum_{n=0}^{\infty}\dfrac{z^n}{(n!)^2}$，它与第一类修正贝塞尔函数有关。
- $\operatorname{EGF}(z)=\sum_{n=0}^{\infty}\dfrac{z^n}{n!(n!)^2}$。

**定义 4.13（多变量情形）**：对于双指标数列 $\{f_{m,n}\}_{m,n\ge0}$，定义：

- $\operatorname{OGF}(x,y)=\sum_{m,n}f_{m,n}x^my^n$。
- $\operatorname{EGF}(x,y)=\sum_{m,n}f_{m,n}\dfrac{x^m}{m!}\dfrac{y^n}{n!}$。
- **混合形式**：$\operatorname{EOGF}(x,y)=\sum_{m,n}f_{m,n}\frac{x^m}{m!}y^n$，且 $\operatorname{OEGF}(x,y)=\sum_{m,n}f_{m,n}x^m\frac{y^n}{n!}$。

**定义 4.14（集合的生成函数）**：

- **单变量**：对于 $S\subseteq\mathbb{N}$，令 $F(z)=\sum_{s\in S}z^s$。带权生成函数为 $F(z)=\sum_{s\in S}a_sz^s$。
- **多变量**：对于 $S_1,\ldots,S_k\subseteq\mathbb{N}$，笛卡尔积的生成函数为

  $$
  F(z_1,\ldots,z_k)=\left(\sum_{s_1\in S_1}z_1^{s_1}\right)\cdots\left(\sum_{s_k\in S_k}z_k^{s_k}\right)=\sum_{(s_1,\ldots,s_k)\in S_1\times\cdots\times S_k}z_1^{s_1}\cdots z_k^{s_k}.
  $$

- **特化**：令 $z_i=f_i(z)$，其中 $f_i(0)=0$。则

  $$
  F(z)=F(f_1(z),\ldots,f_k(z))=\sum_{(s_1,\ldots,s_k)}f_1(z)^{s_1}\cdots f_k(z)^{s_k}.
  $$

- **无穷多个变量**：对于 $S_1,S_2,\ldots\subseteq\mathbb{N}$，

  $$
  F(z_1,z_2,\ldots)=\prod_{i=1}^{\infty}\left(\sum_{s_i\in S_i}z_i^{s_i}\right)=\sum_{(s_1,s_2,\ldots)}\prod_{i=1}^{\infty}z_i^{s_i}.
  $$

**定义 4.15**：设 $\pi\in S_n$。若对所有 $i$ 都有 $\pi(i)\ne i$，则称 $\pi$ 为 $S_n$ 中的错排。用 $d_n$ 表示 $S_n$ 中错排的数目。

小的数值为：$d_0=1$、$d_1=0$、$d_2=1$、$d_3=2$。

**命题 4.16**：错排数满足递推关系

$$
d_{n+1}=n(d_n+d_{n-1}).
$$

*证明*：设 $\pi$ 是 $\{1,2,\ldots,n+1\}$ 上的一个错排。$\pi(n+1)$ 有 $n$ 种选择（可取 $\{1,\ldots,n\}$ 中任一元素 $j$）。令 $\pi(n+1)=j$，分两种情形：

- **情形 1**：$\pi(j)=n+1$。删去元素 $j$ 和 $n+1$ 后，$\pi$ 在剩下的 $n-1$ 个元素上限制为一个错排，因此有 $d_{n-1}$ 个这样的置换。
- **情形 2**：$\pi(j)\ne n+1$。设 $x$ 满足 $\pi(x)=n+1$。在 $\{1,\ldots,n\}$ 上定义错排 $\pi'$：令 $\pi'(x)=j$，且对所有 $i\in\{1,\ldots,n\}\setminus\{x\}$，令 $\pi'(i)=\pi(i)$。由于 $\pi(j)\ne n+1$，可知 $x\ne j$，因此 $\pi'(x)\ne x$。所以 $\pi'$ 确为 $n$ 个元素上的错排。这类置换有 $d_n$ 个。

合并两种情形，得到 $d_{n+1}=n(d_n+d_{n-1})$。$\square$

**使用 OGF**：令 $F(z)=\sum_{n=0}^{\infty}d_nz^n$。由递推关系 $d_{n+1}=nd_n+nd_{n-1}$，两边乘以 $z^n$ 并对 $n\ge1$ 求和：

$$
\sum_{n=1}^{\infty}d_{n+1}z^n=\sum_{n=1}^{\infty}nd_nz^n+\sum_{n=1}^{\infty}nd_{n-1}z^n.
$$

这对应于微分方程

$$
\frac{F(z)-d_0-d_1z}{z}=zF'(z)+z\bigl(zF'(z)+F(z)\bigr).
$$

利用 $d_0=1,d_1=0$，得到 $z^{-1}(F(z)-1)=zF'(z)+z^2F'(z)+zF(z)$，整理为

$$
z^2(1+z)F'(z)+(z^2-1)F(z)+1=0.
$$
