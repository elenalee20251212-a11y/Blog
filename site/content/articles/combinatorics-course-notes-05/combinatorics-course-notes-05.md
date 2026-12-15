---
title: 十二重法再探
date: 2026-10-16
tags:
category: mathematics/combinatorics/combinatorics-course-notes
order: 5
---

# 第 5 讲

## 5.1 十二重法再探

令 $f_{s,t}$ 表示将 $s$ 个球放入 $t$ 个盒子的方式数。

### 1. 不可区分的球，可区分的盒子

**（1）无约束。** 对每个盒子分别记录球数，有

$$
(1+z_1+z_1^2+\cdots)\cdots(1+z_t+z_t^2+\cdots)=\sum_{s_1,\ldots,s_t}z_1^{s_1}\cdots z_t^{s_t}.
$$

令各 $z_i\mapsto z$，可计算系数：

$$
\begin{aligned}
\operatorname{OGF}(z)&=(1-z)^{-t}=\sum_{k=0}^{\infty}\binom{-t}{k}(-z)^k=\sum_{k=0}^{\infty}\binom{k+t-1}{t-1}z^k,\\
\operatorname{OGF}(z,w)&=\sum_{t=0}^{\infty}(1-z)^{-t}w^t=\frac{1}{1-\frac{w}{1-z}}=\frac{1-z}{1-z-w}=1+\frac{w}{1-w}\frac{1}{1-\frac{z}{1-w}},\\
\operatorname{OGF}(w)&=\begin{cases}\dfrac{1}{1-w},&s=0,\\[4pt]\dfrac{w}{(1-w)^{s+1}},&s\ne0.\end{cases}
\end{aligned}
$$

因此，$f_{s,t}=[z^s](1-z)^{-t}=\binom{s+t-1}{t-1}=\left(\!\binom{s}{t}\!\right)$。

**（1′）每个盒子至少有一个球（满射）。**

$$
\begin{aligned}
\operatorname{OGF}(z)&=(z_1+z_1^2+\cdots)\cdots(z_t+z_t^2+\cdots)\xrightarrow{z_i\mapsto z}\left(\frac{z}{1-z}\right)^t,\\
\operatorname{OGF}(z,w)&=\sum_{t=0}^{\infty}\left(\frac{z}{1-z}\right)^tw^t=\frac{1}{1-\frac{zw}{1-z}}=\frac{1-z}{1-z-zw}.
\end{aligned}
$$

因此，$f_{s,t}=[z^s]\left(\dfrac{z}{1-z}\right)^t=[z^{s-t}](1-z)^{-t}=\binom{(s-t)+t-1}{t-1}=\binom{s-1}{t-1}$。

**（1″）每个盒子至多有一个球（单射）。**

$$
\begin{aligned}
\operatorname{OGF}(z)&=(1+z_1)\cdots(1+z_t)\xrightarrow{z_i\mapsto z}(1+z)^t,\\
\operatorname{OGF}(z,w)&=\sum_{t=0}^{\infty}(1+z)^tw^t=\frac{1}{1-(1+z)w}.
\end{aligned}
$$

因此，$f_{s,t}=[z^s](1+z)^t=\binom{t}{s}$。

### 2. 可区分的球，可区分的盒子

对固定的 $t$，定义指数生成函数：

$$
\operatorname{EGF}_t(z_1,\ldots,z_t)=\left(1+z_1+\frac{z_1^2}{2!}+\cdots\right)\cdots\left(1+z_t+\frac{z_t^2}{2!}+\cdots\right)=\sum_{s_1,\ldots,s_t}\frac{z_1^{s_1}\cdots z_t^{s_t}}{s_1!\cdots s_t!}.
$$

令各 $z_i=z$，有

$$
\begin{aligned}
\sum_{s_1,\ldots,s_t}\frac{z^{s_1+\cdots+s_t}}{s_1!\cdots s_t!}
&=\sum_s\left(\sum_{s_1+\cdots+s_t=s}\binom{s}{s_1,\ldots,s_t}\right)\frac{z^s}{s!}\\
&=\operatorname{EGF}_t(z),
\end{aligned}
$$

其中 $\binom{s}{s_1,\ldots,s_t}=\dfrac{s!}{s_1!\cdots s_t!}$。因此，$f_{s,t}=\sum_{s_1+\cdots+s_t=s}\binom{s}{s_1,\ldots,s_t}$。利用闭式

$$
\operatorname{EGF}_t(z)=(e^z)^t=e^{tz}=\sum_s\frac{(tz)^s}{s!},
$$

可得 $f_{s,t}=s![z^s]\operatorname{EGF}_t(z)=t^s$。这本质上就是多项式定理的标准组合证明：

- 将 $(x_1+\cdots+x_t)^s$ 展开为 $s$ 个和的乘积。
- 每一项都来自在这 $s$ 个因子中各选一个 $x_i$。
- $x_1^{s_1}\cdots x_t^{s_t}$ 的系数，等于恰好选取 $s_i$ 次 $x_i$ 的方式数，即多项式系数 $\binom{s}{s_1,\ldots,s_t}$。
- 令 $x_i=1$，得到 $t^s=\sum_{s_1,\ldots,s_t}\binom{s}{s_1,\ldots,s_t}$。

回到十二重法的各情形：

$$
\operatorname{EGF}_t(z)=e^{tz},\qquad \operatorname{EOGF}(z,w)=\sum_t e^{tz}w^t=\frac{1}{1-e^zw}.
$$

**（2′）每个盒子至少有一个球。**

$$
\begin{gathered}
\operatorname{EGF}_t(z)=\left(z+\frac{z^2}{2!}+\cdots\right)^t=(e^z-1)^t.
\\
\operatorname{EOGF}(z,w)=\sum_t(e^z-1)^tw^t=\frac{1}{1-w(e^z-1)}.
\\
f_{s,t}=s![z^s]\operatorname{EGF}_t(z)=t!\left\{\begin{matrix}s\\t\end{matrix}\right\}\quad\text{（从一个含 }s\text{ 个元素的集合到一个含 }t\text{ 个元素的集合的满射数）}.
\end{gathered}
$$

**（2″）每个盒子至多有一个球。**

$$
\begin{gathered}
\operatorname{EGF}_t(z)=(1+z)^t.
\\
\operatorname{EOGF}(z,w)=\frac{1}{1-w(1+z)}.
\\
f_{s,t}=s![z^s](1+z)^t=s!\binom{t}{s}=t^{\underline{s}}\quad（下降阶乘）。
\end{gathered}
$$

### 3. 可区分的球，不可区分的盒子

**（3′）每个盒子至少有一个球。** 由于盒子不可区分，我们将有序情形除以 $t!$：

$$
\begin{gathered}
\operatorname{EGF}(z)=\frac{1}{t!}(e^z-1)^t.
\\
f_{s,t}=\frac{1}{t!}\left(t!\left\{\begin{matrix}s\\t\end{matrix}\right\}\right)=\left\{\begin{matrix}s\\t\end{matrix}\right\}.
\end{gathered}
$$

**（3）无约束。** 按非空盒子的个数 $i$ 求和：

$$
\begin{gathered}
\operatorname{EGF}_t(z)=\sum_{i=0}^t\frac{1}{i!}(e^z-1)^i.
\\
\begin{aligned}
\operatorname{EOGF}(z,w)&=\sum_t\sum_{i=0}^t\frac{1}{i!}(e^z-1)^iw^t\\
&=\sum_{i=0}^{\infty}\left(\frac{(e^z-1)^i}{i!}w^i\sum_{j=0}^{\infty}w^j\right)=\frac{e^{w(e^z-1)}}{1-w},\\
\end{aligned}
\\
f_{s,t}=\sum_{i=0}^t\left\{\begin{matrix}s\\i\end{matrix}\right\}.
\end{gathered}
$$

**（3″）每个盒子至多有一个球。**

$$
\begin{gathered}
\operatorname{EGF}_t(z)=\sum_{i=0}^t\frac{z^i}{i!}.
\\
\operatorname{EOGF}(z,w)=\sum_{t=0}^{\infty}\left(\sum_{i=0}^t\frac{z^i}{i!}\right)w^t=\frac{e^{wz}}{1-w}.
\\
f_{s,t}=s![z^s]\operatorname{EGF}_t(z)=[s\le t]\quad\text{（若 }s\le t\text{ 则为 }1\text{，否则为 }0\text{）}.
\end{gathered}
$$

### 4. 不可区分的球，不可区分的盒子

**（4）无约束。**

$$
\begin{gathered}
\operatorname{OGF}(z,w)=\prod_{i=1}^{\infty}\frac{1}{1-z^iw}.
\\
f_{s,t}=p_t(s+t)\quad\text{（将 }s\text{ 分拆为至多 }t\text{ 个部分的分拆数）}.
\end{gathered}
$$

**（4′）每个盒子至少有一个球。**

$$
\begin{gathered}
\operatorname{OGF}(z)=z^t\prod_{i=1}^t\frac{1}{1-z^i}\quad\text{（固定 }t\text{）}.
\\
f_{s,t}=p_t(s)\quad\text{（将 }s\text{ 分拆为恰好 }t\text{ 个部分的分拆数）}.
\end{gathered}
$$

**（4″）每个盒子至多有一个球。** 因为球与盒子都不可区分，唯一的配置是在 $s$ 个盒子中各放一个球。仅当 $s\le t$ 时才可行。

$$
\begin{gathered}
\begin{aligned}
\operatorname{OGF}(z,w)&=\underbrace{\left(\sum_{s=0}^{\infty}(zw)^s\right)}_{\text{有球的盒子}}\cdot\underbrace{\left(\sum_{k=0}^{\infty}w^k\right)}_{\text{空盒子}}\\
&=\frac{1}{(1-w)(1-zw)}=\sum_{k=0}^{\infty}w^k\sum_{j=0}^kz^j.
\end{aligned}
\\
f_{s,t}=[s\le t].
\end{gathered}
$$

下面的表汇总十二重法。表中 L 表示球或盒子可区分，U 表示不可区分；Inj.、Surj. 分别表示单射、满射。

| 球 / 盒子 | 条件 | 计数 $f(n,k)$ | 生成函数 |
|:--|:--|:--|:--|
| L / L | 任意 | $k^n$ | EGF：$(e^z)^k=e^{kz}$ |
| L / L | $\le1$（单射） | $k^n$ | EGF：$(1+z)^k$ |
| L / L | $\ge1$（满射） | $k!S(n,k)$ | EGF：$(e^z-1)^k$ |
| U / L | 任意 | $\binom{n+k-1}{k-1}$ | OGF：$(1-z)^{-k}$ |
| U / L | $\le1$（单射） | $\binom{k}{n}$ | OGF：$(1+z)^k$ |
| U / L | $\ge1$（满射） | $\binom{n-1}{k-1}$ | OGF：$z^k(1-z)^{-k}$ |
| L / U | 任意 | $\displaystyle\sum_{i=1}^kS(n,i)$ | EGF：$\displaystyle\sum_{i=0}^k\frac{(e^z-1)^i}{i!}$ |
| L / U | $\le1$（单射） | $[n\le k]$ | EGF：$\displaystyle\sum_{i=0}^k\frac{z^i}{i!}$ |
| L / U | $\ge1$（满射） | $S(n,k)$ | EGF：$\dfrac{1}{k!}(e^z-1)^k$ |
| U / U | 任意 | $p_{\le k}(n)$ | OGF：$\displaystyle\prod_{i=1}^k\frac{1}{1-z^i}$ |
| U / U | $\le1$（单射） | $[n\le k]$ | OGF：$\displaystyle\sum_{i=0}^kz^i$ |
| U / U | $\ge1$（满射） | $p_k(n)$ | OGF：$\displaystyle z^k\prod_{i=1}^k\frac{1}{1-z^i}$ |

表 2：球（$n$）入盒（$k$）的十二重法。

原表的 L/L 单射计数栏将 $k^n$ 与任意情形重复列出，但同一行生成函数为 $(1+z)^k$；按该生成函数取系数应为 $n!\binom{k}{n}$。原表 L/U 任意情形的计数栏从 $i=1$ 求和，而生成函数从 $i=0$ 求和。此处均按原表分别保留，不以推测替换原文。

# 第 5 讲（续）

## 5.2 分拆 I：基本概念

**定义 5.1**：原文称 $n$ 的一个 $k$-partition 为整数序列 $(\lambda_1,\ldots,\lambda_k)$，其中 $\lambda_1\ge\cdots\ge\lambda_k>0$ 且 $\lambda_1+\cdots+\lambda_k=n$。

**定义 5.2**：原文称 $n$ 的一个 weak $k$-partition 为整数序列 $(\lambda_1,\ldots,\lambda_k)$，其中 $\lambda_1\ge\cdots\ge\lambda_k\ge0$ 且 $\lambda_1+\cdots+\lambda_k=n$。

**定义 5.3**：原文称 $n$ 的一个 $k$-composition 为整数序列 $(\lambda_1,\ldots,\lambda_k)$，其中对所有 $i$ 都有 $\lambda_i>0$，且 $\lambda_1+\cdots+\lambda_k=n$。

**定义 5.4**：原文称 $n$ 的一个 weak $k$-composition 为整数序列 $(\lambda_1,\ldots,\lambda_k)$，其中对所有 $i$ 都有 $\lambda_i\ge0$，且 $\lambda_1+\cdots+\lambda_k=n$。

以下记号中，令 $\lambda=(\lambda_1,\ldots,\lambda_k)$：

- $\lambda\vdash n$：$\lambda$ 是 $n$ 的一个分拆。
- $\lambda\models n$：$\lambda$ 是 $n$ 的一个 $k$-composition（即正整数项按次序排列，和为 $n$）。
- $|\lambda|=\lambda_1+\cdots+\lambda_k$。
- $p_{\le k}(n)$：weak $k$-partition 的数目；等价地，将 $n$ 分拆为至多 $k$ 个部分的方式数。
- $p_k(n)$：$k$-partition 的数目；等价地，将 $n$ 分拆为恰好 $k$ 个部分的方式数。
- $p(n)$：$n$ 的分拆总数。
- $p(\lambda)$：类型为 $\lambda$ 的集合划分数。

**定义 5.5**：设 $\lambda=(\lambda_1,\ldots,\lambda_k)$ 是一个分拆。$\lambda$ 的杨氏图定义为由方格组成的图形，其中第 $i$ 行含有 $\lambda_i$ 个方格，且各行左对齐。

![定义 5.5：杨氏图示意](./定义5.5-杨氏图.png)

**定义 5.6**：$\lambda$ 的共轭分拆 $\lambda^T$ 是唯一一个通过转置对应的杨氏图（交换行与列）得到的分拆。

**例 5.7**：令 $\lambda=(5,4,3)$。它的杨氏图为：

![例 5.7：分拆 $\lambda=(5,4,3)$ 的杨氏图](./例5.7-分拆λ-5-4-3的杨氏图.png)

其共轭分拆为 $\lambda^T=(3,3,3,2,1)$，对应的杨氏图如下：

![例 5.7：共轭分拆的杨氏图](./例5.7-共轭分拆的杨氏图.png)

**定理 5.8**：存在如下双射：

$$
\{n\text{ 的 weak }k\text{-partitions}\}\longleftrightarrow\{n\text{ 的各部分均属于 }\{1,\ldots,k\}\text{ 的分拆}\}.
$$

*证明*：对每个分拆取其共轭。至多含 $k$ 个部分的分拆对应于至多有 $k$ 行的杨氏图。转置后至多有 $k$ 列，因此最大部分至多为 $k$。$\square$

**定理 5.9**：存在如下双射：

$$
\{n\text{ 的 weak }k\text{-partitions}\}\longleftrightarrow\{n+k\text{ 的 }k\text{-partitions}\}.
$$

*证明*：对左侧的每个分拆，用其杨氏图表示（允许补上空行），在最左侧添加一列高度为 $k$ 的方格。这使 $k$ 个部分各增加 $1$，从而每个部分都严格为正；所得即为 $n+k$ 的恰含 $k$ 个部分的分拆。反过来，对右侧的分拆删去第一列（该列必有高度 $k$），便得到 $n$ 的至多含 $k$ 个部分的分拆。$\square$

## 5.3 分拆 II：生成函数

**定义 5.10**：令 $m_i$ 表示分拆 $\lambda$ 中部分 $i$ 的重数（即 $i$ 在 $\lambda$ 中出现的次数）。则有

$$
\sum_{i\ge1}i\cdot m_i=n,\qquad \sum_{i\ge1}m_i=k.
$$

分拆与以下序列之间存在自然对应：

$$
\{\text{分拆}\}\longleftrightarrow\left\{(m_1,m_2,\ldots):m_i\in\mathbb{N},\ \sum_i m_i<\infty\right\}.
$$

**例 5.11**：令 $\lambda=(3,3,3,2,1)$。那么 $m_1=1$、$m_2=1$、$m_3=3$，且对 $i\ge4$ 有 $m_i=0$。

考虑多变量生成函数：

$$
F(z_1,z_2,\ldots)=\prod_{i=1}^{\infty}(1+z_i+z_i^2+\cdots)=\sum_{(m_1,m_2,\ldots)}z_1^{m_1}z_2^{m_2}\cdots.
$$

令 $z_i=z^i$，便得到 $n$ 的分拆生成函数：

$$
F(z)=\sum_{(m_1,m_2,\ldots)}z^{1\cdot m_1+2\cdot m_2+\cdots}=\sum_n\left(\sum_{\lambda\vdash n}1\right)z^n=\sum_n p(n)z^n.
$$

**定理 5.12**：若分拆中部分 $i$ 的重数 $m_i$ 必须属于集合 $S_i\subseteq\mathbb{N}$，则其普通生成函数为

$$
\prod_{i=1}^{\infty}\left(\sum_{m_i\in S_i}z^{i\cdot m_i}\right).
$$

**推论 5.13**：分拆数 $p(n)$ 的生成函数为

$$
\sum_{n=0}^{\infty}p(n)z^n=\prod_{i=1}^{\infty}\frac{1}{1-z^i}.
$$

**推论 5.14**：部分大小至多为 $k$（等价地，至多有 $k$ 个部分）的分拆，其生成函数为

$$
\sum_{n=0}^{\infty}p_{\le k}(n)z^n=\prod_{i=1}^k\frac{1}{1-z^i}.
$$

**推论 5.15**：恰有 $k$ 个部分的分拆，其生成函数为

$$
\begin{aligned}
\sum_{n=0}^{\infty}p_k(n)z^n
&=\sum_{n=0}^{\infty}\bigl(p_{\le k}(n)-p_{\le k-1}(n)\bigr)z^n\\
&=\prod_{i=1}^k\frac{1}{1-z^i}-\prod_{i=1}^{k-1}\frac{1}{1-z^i}\\
&=\left(\frac{1}{1-z^k}-1\right)\prod_{i=1}^{k-1}\frac{1}{1-z^i}\\
&=z^k\prod_{i=1}^k\frac{1}{1-z^i}.
\end{aligned}
$$

**命题 5.16（双变量生成函数）**：令 $z_i=z^iw$，可得双变量生成函数，其中 $z$ 的指数记录 $n$，而 $w$ 的指数记录部分数 $k$：

$$
\begin{aligned}
F(z_1,z_2,\ldots)
&=\sum_{(m_1,m_2,\ldots)}(z^1w)^{m_1}(z^2w)^{m_2}\cdots\\
&=\sum_{(m_1,m_2,\ldots)}z^{\sum i m_i}w^{\sum m_i}\\
&=\sum_{n,k}p_k(n)z^nw^k\\
&=\prod_{i=1}^{\infty}\frac{1}{1-z^iw}.
\end{aligned}
$$

**推论 5.17（分拆恒等式）**：结合上述结果，得到欧拉恒等式：

$$
\prod_{i=1}^{\infty}\frac{1}{1-z^iw}=\sum_{k=0}^{\infty}\frac{z^kw^k}{\prod_{i=1}^k(1-z^i)}.
$$

*代数证明*：令 $P(w)$ 表示左侧的生成函数：

$$
P(w)=\prod_{i=1}^{\infty}\frac{1}{1-z^iw}.
$$

考察 $P(w)$ 与 $P(zw)$ 的关系：

$$
P(zw)=\prod_{i=1}^{\infty}\frac{1}{1-z^i(zw)}=\prod_{i=1}^{\infty}\frac{1}{1-z^{i+1}w}=\prod_{j=2}^{\infty}\frac{1}{1-z^jw}.
$$

与 $P(w)$ 的定义比较可知，$P(zw)$ 缺少首个因子 $\dfrac{1}{1-zw}$。因此得到函数方程：

$$
P(w)=\frac{1}{1-zw}P(zw)\quad\Longrightarrow\quad(1-zw)P(w)=P(zw).
$$

现在设 $P(w)$ 关于 $w$ 的幂级数展开为

$$
P(w)=\sum_{k=0}^{\infty}A_k(z)w^k.
$$

将其代入函数方程：

$$
(1-zw)\sum_{k=0}^{\infty}A_k(z)w^k=\sum_{k=0}^{\infty}A_k(z)(zw)^k.
$$

展开左侧：

$$
\sum_{k=0}^{\infty}A_k(z)w^k-\sum_{k=0}^{\infty}zA_k(z)w^{k+1}=\sum_{k=0}^{\infty}z^kA_k(z)w^k.
$$

比较两侧 $w^k$ 的系数。对 $k\ge1$，有

$$
[w^k]\mathrm{LHS}=A_k(z)-zA_{k-1}(z),\qquad [w^k]\mathrm{RHS}=z^kA_k(z).
$$

由此得到递推关系：

$$
A_k(z)-zA_{k-1}(z)=z^kA_k(z)\quad\Longrightarrow\quad A_k(z)(1-z^k)=zA_{k-1}(z).
$$

解出 $A_k(z)$：

$$
A_k(z)=\frac{z}{1-z^k}A_{k-1}(z).
$$

由于 $A_0(z)=1$（无穷乘积的常数项为 $1$），反复应用递推式：

$$
\begin{aligned}
A_1(z)&=\frac{z}{1-z}A_0(z)=\frac{z}{1-z},\\
A_2(z)&=\frac{z}{1-z^2}A_1(z)=\frac{z^2}{(1-z)(1-z^2)},\\
&\ \vdots\\
A_k(z)&=\frac{z^k}{\prod_{i=1}^k(1-z^i)}.
\end{aligned}
$$

将 $A_k(z)$ 代回 $P(w)$ 的级数展开，得到恒等式：

$$
\prod_{i=1}^{\infty}\frac{1}{1-z^iw}
=\sum_{k=0}^{\infty}\frac{z^k}{\prod_{i=1}^{k}(1-z^i)}w^k.
$$

$\square$

# 第 5 讲（续）

## 5.4 分拆 III：渐近行为

考虑将分拆的部分限制为至多 $k$ 的生成函数：

$$
p_{\le k}(z)=\prod_{i=1}^k\frac{1}{1-z^i}.
$$

这是一个有理函数。回顾有理函数渐近分析的一般方法。令 $\mathcal{P}$ 为有理函数 $f(z)$ 的极点集合。对极点 $\rho\in\mathcal{P}$，令 $r_\rho$ 表示其阶数。假设存在唯一的极点 $\rho_0$，其绝对值最小（主导极点），且阶数最大，记为 $r_0$。部分分式分解给出：

$$
\begin{aligned}
f(z)&\approx\frac{C}{(\rho_0-z)^{r_0}}=\frac{C}{\rho_0^{r_0}(1-z/\rho_0)^{r_0}}\\
&=\frac{C}{\rho_0^{r_0}}\sum_{n=0}^{\infty}\binom{n+r_0-1}{r_0-1}\left(\frac{z}{\rho_0}\right)^n\\
&\sim\frac{C}{\rho_0^{r_0}}\sum_{n=0}^{\infty}\frac{n^{r_0-1}}{(r_0-1)!}\rho_0^{-n}z^n.
\end{aligned}
$$

因此，系数满足 $[z^n]f(z)\sim\dfrac{C}{\rho_0^{r_0+n}}\dfrac{n^{r_0-1}}{(r_0-1)!}$。

现在将其应用于 $p_{\le k}(z)$。它的极点是单位根。极点 $z=1$ 出现在每个因子 $(1-z^i)$ 中，因此其阶数为 $k$。任何其他单位根 $\zeta\ne1$ 出现在较少的因子中，故其阶数严格小于 $k$。因此，$\rho_0=1$ 是唯一的主导极点，且具有最大阶数 $r_0=k$。

计算常数 $C$（原文称 residue coefficient）：

$$
C=\lim_{z\to1}(1-z)^kp_{\le k}(z)=\lim_{z\to1}\prod_{j=1}^k\frac{1-z}{1-z^j}=\prod_{j=1}^k\frac1j=\frac1{k!}.
$$

将 $\rho_0=1$、$r_0=k$ 和 $C=1/k!$ 代入渐近公式：

$$
[z^n]p_{\le k}(z)\sim\frac{1}{k!}\frac{n^{k-1}}{(k-1)!}.
$$

因此：

**定理 5.18**：

$$
p_{\le k}(n)\sim\frac{n^{k-1}}{k!(k-1)!}.
$$

**推论 5.19**：由于 $p_k(n)=p_{\le k}(n)-p_{\le k-1}(n)$ 且 $p_{\le k-1}(n)=O(n^{k-2})$，有

$$
p_k(n)\sim\frac{n^{k-1}}{k!(k-1)!}.
$$

**定理 5.20（Hardy–Ramanujan）**：分拆总数的渐近行为为

$$
p(n)\sim\frac{1}{4n\sqrt3}\exp\left(\pi\sqrt{\frac{2n}{3}}\right).
$$

## 5.5 分拆 IV：特殊分拆

**定义 5.21**：定义以下计数函数：

$$
\begin{aligned}
o(n)&:=\#\{n\text{ 分拆为奇数部分的方式（部分属于 }2\mathbb{N}-1\text{）}\},\\
q(n)&:=\#\{n\text{ 分拆为互不相同部分的方式}\},\\
k(n)&:=\#\{n\text{ 分拆为互不相同的奇数部分的方式}\}.
\end{aligned}
$$

相应的普通生成函数为：

$$
\begin{aligned}
o(z)&=\prod_{i=1}^{\infty}\frac{1}{1-z^{2i-1}}=\frac{1}{1-z}\frac{1}{1-z^3}\frac{1}{1-z^5}\cdots,\\
q(z)&=\prod_{i=1}^{\infty}(1+z^i)=(1+z)(1+z^2)(1+z^3)\cdots,\\
k(z)&=\prod_{i=1}^{\infty}(1+z^{2i-1})=(1+z)(1+z^3)(1+z^5)\cdots.
\end{aligned}
$$

**定理 5.22**：将 $n$ 分拆为奇数部分的分拆数，等于将 $n$ 分拆为互不相同部分的分拆数，即 $o(z)=q(z)$。

*代数证明*：对 $q(z)$ 的无穷乘积作变形：

$$
q(z)=\prod_{i=1}^{\infty}(1+z^i)=\prod_{i=1}^{\infty}\frac{1-z^{2i}}{1-z^i}=\frac{\prod_{i=1}^{\infty}(1-z^{2i})}{\prod_{j=1}^{\infty}(1-z^j)}.
$$

分子中的因子恰好约去分母中指数为偶数的项。因此，分母中只剩下指数为奇数的项：

$$
q(z)=\prod_{k=1}^{\infty}\frac{1}{1-z^{2k-1}}=o(z).
$$

*组合证明（Glaisher 双射）*：每个正整数 $n$ 都可以唯一地写成 $n=2^k\cdot m$，其中 $m$ 为奇数。

- **互异部分 $\to$ 奇数部分**：设 $\lambda=(\lambda_1,\ldots,\lambda_k)$ 是一个部分互不相同的分拆。对每个部分 $\lambda_i$，写成 $\lambda_i=2^{a_i}\cdot b_i$，其中 $b_i$ 为奇数。将其映为含有 $2^{a_i}$ 个奇数 $b_i$ 的分拆。由于原分拆的各部分互不相同，所得奇数部分的集合唯一确定。
- **奇数部分 $\to$ 互异部分**：设 $\mu$ 是一个由奇数部分组成的分拆。若奇数 $m$ 出现 $k$ 次，将 $k$ 写成二进制形式：$k=\sum_j c_j2^j$，其中 $c_j\in\{0,1\}$。用互异部分 $\{2^j\cdot m\mid c_j=1\}$ 替换这 $k$ 个 $m$。对所有奇数部分 $m$ 都这样处理，便得到一个部分互不相同的分拆。

这构成一个双射，因此 $o(n)=q(n)$。$\square$

**命题 5.23**：$n$ 的自共轭分拆数等于 $k(n)$（即分拆为互不相同奇数部分的分拆数）。

*证明*：存在一个双射，将自共轭分拆的主钩映到互不相同的奇数部分。设 $\lambda$ 是一个自共轭分拆，考虑它的杨氏图。主钩是以主对角线上的格子为中心的钩。令 $h_{ii}$ 表示格子 $(i,i)$ 的钩长。由于 $\lambda$ 自共轭，臂长等于腿长，因此 $h_{ii}=2\times(\text{臂长})+1$，必为奇数。此外，主对角线上的钩长严格递减。因此，集合 $\{h_{11},h_{22},\ldots,h_{rr}\}$ 构成 $n$ 的一个互不相同奇数部分分拆。反过来，给定互不相同的奇数部分，可以沿其中点将它们“折弯”成对称的钩，再将这些钩组装为一个自共轭杨氏图。

![命题 5.23：主对角线钩与互异奇数部分之间的双射示意图](./命题5.23-主对角钩的双射示意图.png)

$\square$

# 第 5 讲（续）

## 5.6 欧拉五角数定理

考虑分拆生成函数的倒数：

$$
\begin{aligned}
p(z)^{-1}&=\prod_{i=1}^{\infty}(1-z^i)\\
&=\sum_{k=0}^{\infty}(-1)^k\sum_{\lambda_1>\cdots>\lambda_k>0}z^{\lambda_1+\cdots+\lambda_k}\\
&=\sum_{\lambda\in\mathcal{D}}(-1)^{\ell(\lambda)}z^{|\lambda|}\\
&=\sum_{n=0}^{\infty}(s(n)-t(n))z^n,
\end{aligned}
$$

其中 $\mathcal{D}$ 是由互不相同部分组成的分拆集合；$s(n)$ 是 $n$ 分拆为偶数个互异部分的方式数，$t(n)$ 是 $n$ 分拆为奇数个互异部分的方式数。

**定理 5.24（欧拉五角数定理）**：令 $w(m):=\dfrac{m(3m-1)}{2}$ 为广义五角数。则

$$
\prod_{i=1}^{\infty}(1-z^i)=\sum_{m=-\infty}^{\infty}(-1)^mz^{w(m)}=1+\sum_{m=1}^{\infty}(-1)^m\left(z^{w(m)}+z^{w(-m)}\right).
$$

按系数表示：

$$
s(n)-t(n)=\begin{cases}(-1)^m,&\text{若存在 }m\in\mathbb{Z}\text{ 使 }n=\dfrac{m(3m-1)}{2},\\[4pt]0,&\text{否则。}\end{cases}
$$

**推论 5.25（分拆数的递推关系）**：由于 $p(z)\cdot p(z)^{-1}=1$，有

$$
\left(\sum_{n=0}^{\infty}p(n)z^n\right)\left(\sum_{m=-\infty}^{\infty}(-1)^mz^{w(m)}\right)=1.
$$

比较 $n>0$ 时 $z^n$ 的系数，得到递推关系：

$$
\begin{aligned}
p(n)&=\sum_{m\in\mathbb{Z}\setminus\{0\}}(-1)^{m-1}p(n-w(m))\\
&=p(n-1)+p(n-2)-p(n-5)-p(n-7)+p(n-12)+p(n-15)-\cdots,
\end{aligned}
$$

其中若 $k<0$，则 $p(k)=0$。
