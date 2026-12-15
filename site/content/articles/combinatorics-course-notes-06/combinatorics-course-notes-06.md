---
title: 五角数定理证明与几何解释
date: 2026-10-16
tags:
category: mathematics/combinatorics/combinatorics-course-notes
order: 6
---

# 第 6 讲

期中考试范围：形式幂级数、生成函数、斯特林数、分拆、容斥原理（PIE）。

## 6.1 分拆 V：欧拉五角数定理的证明

**定理 6.1（欧拉五角数定理）**：令 $w(m):=\dfrac{m(3m-1)}{2}$ 为广义五角数。则

$$
p^{-1}(z)=\prod_{i=1}^{\infty}(1-z^i)=\sum_{m=-\infty}^{\infty}(-1)^mz^{w(m)}.
$$

用分拆统计量 $s(n)$ 和 $t(n)$ 表示，有

$$
s(n)-t(n)=\begin{cases}(-1)^m,&\text{若 }n=w(m),\\[4pt]0,&\text{否则。}\end{cases}
$$

*证明*：使用 Franklin 对合。设 $\lambda$ 是一个由互异部分组成的 $n$ 的分拆。用点表示其 Ferrers 图。定义图形的以下几何组成部分：

- **底行（base，$b$）**：最底下一行的点数（即最小部分 $\lambda_k$）。
- **斜段（slope，$k$）**：最右侧对角线尾段的长度。

![底行与斜段的定义示意图](./图6.1-斜段与底行示意.png)

根据 $b$ 与 $k$ 的关系，以及斜段和底行是否相交（是否共有一个点），分四种情形定义 Franklin 对合：

1. **$b>k$ 且不相交（$b\cap k=\varnothing$）**。将斜段上的 $k$ 个点移出，构成一条新的底行。

   ![情形 1：将斜段移作新的底行](./图6.1-情形1-斜段移到底行.png)

2. **$b\le k$ 且不相交（$b\cap k=\varnothing$）**。将底行上的 $b$ 个点移出，构成一条新的斜段。

   ![情形 2：将底行移作新的斜段](./图6.1-情形2-底行移成斜段.png)

3. **$b>k+1$ 且相交（$b\cap k\ne\varnothing$）**。将斜段上的 $k$ 个点移出，构成一条新的底行。（注意：由于 $b>k+1$，移去斜段后仍留下合法的底行。）

   ![情形 3：相交时将斜段移作新的底行](./图6.1-情形3-相交斜段移到底行.png)

4. **$b\le k-1$ 且相交（$b\cap k\ne\varnothing$）**。将底行上的 $b$ 个点移出，构成一条新的斜段。

   ![情形 4：相交时将底行移作新的斜段](./图6.1-情形4-相交底行移成斜段.png)

有以下观察：

1. 应用 Franklin 映射后，所得分拆的各部分仍互不相同。
2. 连续应用两次该映射会回到原分拆（因此它是一个对合）。
3. 应用一次该映射会使部分数改变 $\pm1$，从而改变奇偶性（偶数 $\leftrightarrow$ 奇数）。

**例外情形（不动点）**：以下两个边界情形中，该映射未定义，因为相应移动会得到非法分拆：

1. **$b=k$ 且相交**。此时不能将斜段移到底行（会重叠），也不能将底行移到斜段。点的总数为 $n=k+(k+1)+\cdots+(2k-1)=\dfrac{k(3k-1)}2=w(k)$。部分数为 $k$，故贡献为 $(-1)^k$。
2. **$b=k+1$ 且相交**。此时将斜段移到底行或将底行移到斜段都会失败。点的总数为 $n=(k+1)+\cdots+2k=\dfrac{k(3k+1)}2=w(-k)$。部分数为 $k$，故贡献为 $(-1)^k=(-1)^{-k}$。

因此，仅当某个整数 $m\ne0$ 满足 $n=w(m)$ 时，$s(n)-t(n)$ 才非零；此时其值为 $(-1)^m$。$\square$

**注 6.2**：术语“五角数”源自古希腊的多边形数概念。正如平方数 $(1,4,9,\ldots)$ 表示排列成正方形的点数，五角数表示排列成嵌套正五边形的点数。

## 6.2 几何解释

从一个点开始，逐层添加点，形成共用一个顶点的更大五边形。

![五角数 $w(1)=1$、$w(2)=5$、$w(3)=12$ 的点阵示意](./图6.2-五角数1-5-12点阵.png)

第 $m$ 个五角数的代数公式为

$$
w(m)=\frac{m(3m-1)}{2}.
$$

当 $m=1,2,3$ 时，其值依次为 $1,5,12$。

在欧拉五角数定理（第 5、6 讲）的语境中，我们考虑广义五角数，允许指标 $m$ 取负整数：

$$
w(m)=\frac{m(3m-1)}{2},\qquad m\in\{0,\pm1,\pm2,\ldots\}.
$$

分拆生成函数中出现的指数序列如下：

- $m=1\Longrightarrow1$；
- $m=-1\Longrightarrow\dfrac{(-1)(-4)}2=2$；
- $m=2\Longrightarrow5$；
- $m=-2\Longrightarrow\dfrac{(-2)(-7)}2=7$；
- $m=3\Longrightarrow12$。

在 Franklin 的组合证明（第 6 讲）中，我们操作 Ferrers 图。需要注意的是，Ferrers 图本身并不呈正五边形形状，而是呈梯形。之所以称为“五角数”，是因为对合的不动点（即对合无法实施的情形）中的点总数满足五角数公式。

**情形 1：斜段等于底行（$k=b$）**。此时分拆由 $k$ 个部分组成，其长度为 $k,k+1,\ldots,2k-1$。点的总数为

$$
n=k+(k+1)+\cdots+(2k-1)=\frac{k(3k-1)}2=w(k).
$$

例：$k=3$（点的总数为 $12$）。

![固定点情形 1：$k=3$ 时斜段等于底行](./图6.2-固定点情形1-k等于3.png)

**情形 2：斜段比底行多 $1$（$k=b+1$）**。此时分拆由 $k$ 个部分组成，其长度为 $k+1,\ldots,2k$。点的总数为

$$
n=(k+1)+\cdots+2k=\frac{k(3k+1)}2=w(-k).
$$

例：$k=3$（点的总数为 $15$）。

![固定点情形 2：$k=3$ 时斜段比底行多一](./图6.2-固定点情形2-k等于3.png)

# 第 6 讲（续）

## 6.3 循环型

对任意置换 $\pi\in S_n$，都可以将 $\pi$ 唯一地分解为若干互不相交循环的乘积（唯一性忽略循环的排列次序）。

**定义 6.3**：置换 $\pi$ 的循环型可以用以下等价方式定义：

- $\pi$ 的所有互不相交循环长度构成的多重集。
- 一个分拆 $\lambda\vdash n$。例如：

  $$
  \pi=(1\ 2\ 3\ 4)(5\ 6)(7\ 8)(9)(10)\in S_{10}\longmapsto\lambda=(4,2,2,1,1)\vdash10.
  $$

- 一个重数序列 $\mathbf{m}=(m_1,m_2,\ldots,m_n)$，其中 $m_i$ 是长度为 $i$ 的循环数。以上例子对应：

  $$
  \pi\longmapsto(2,2,0,1,0,\ldots,0),
  $$

  因为有两个 $1$-循环、两个 $2$-循环、零个 $3$-循环和一个 $4$-循环。注意，$\sum_{i=1}^n i\cdot m_i=n$。

**命题 6.4**：$S_n$ 中循环型对应于重数向量 $(m_1,m_2,\ldots,m_n)$ 的置换数为

$$
\frac{n!}{\prod_{i=1}^n m_i!\cdot i^{m_i}}.
$$

*证明*：通过计数并校正重复计数来证明。

1. **填入结构**：设有一个与重数向量 $(m_1,m_2,\ldots,m_n)$ 对应的空循环位置模板。具体而言，有 $m_1$ 个长度为 $1$ 的位置、$m_2$ 个长度为 $2$ 的位置，依此类推。位置总数为 $\sum_i i\cdot m_i=n$。将数字 $\{1,2,\ldots,n\}$ 填入这些位置，有 $n!$ 种方式。
2. **校正循环移位（内部对称性）**：长度为 $i$ 的循环，根据起始元素不同，可写成 $i$ 种等价形式（例如，$(a\ b\ c)=(b\ c\ a)=(c\ a\ b)$）。由于有 $m_i$ 个长度为 $i$ 的循环，每个循环都造成因子 $i$ 的重复计数。因此，对每个 $i$，需除以 $i^{m_i}$。
3. **校正循环的排列次序（外部对称性）**：互不相交的循环可交换；同长度循环的排列次序无关紧要（例如，$(a\ b)(c\ d)=(c\ d)(a\ b)$）。由于有 $m_i$ 个长度为 $i$ 的循环，它们有 $m_i!$ 种排列方式。因此，对每个 $i$，需除以 $m_i!$。

合并以上步骤，具有给定循环型的不同置换数为

$$
\frac{n!}{\prod_{i=1}^n(i^{m_i}\cdot m_i!)}.
$$

$\square$

## 6.4 杨氏表

**定义 6.5**：形状为 $\lambda\vdash n$ 的标准杨氏表（SYT），是将数字 $1,2,\ldots,n$ 填入 $\lambda$ 的杨氏图所得的表（每个数字恰好出现一次），并满足：

- 每一行从左到右严格递增；
- 每一列从上到下严格递增。

令 $f^\lambda$ 表示形状为 $\lambda$ 的标准杨氏表数。对称群 $S_n$ 的表示论中有一个基本结果：$\mathbb{C}$ 上的不可约表示由 $n$ 的分拆标记。具体而言，$\operatorname{Irr}(S_n)=\{S^\lambda:\lambda\vdash n\}$，且模 $S^\lambda$ 的维数为 $\dim S^\lambda=f^\lambda$。

由 Wedderburn–Artin 定理（它联系群代数 $\mathbb{C}[S_n]$ 的维数与其不可约表示），得到恒等式：

$$
\sum_{\lambda\vdash n}(f^\lambda)^2=n!.
$$

$f^\lambda$ 可由钩长公式直接计算：

**定理 6.6（钩长公式）**：

$$
f^\lambda=\frac{n!}{\prod_{u\in\lambda}h_u},
$$

其中 $h_u$ 是 $\lambda$ 的杨氏图中格子 $u$ 的钩长。

**例 6.7**：令 $\lambda=(4,3,2)\vdash9$。形状为 $\lambda$ 的一个标准杨氏表为：

![例 6.7：形状为 $\lambda=(4,3,2)$ 的标准杨氏表](./例6.7-标准杨氏表.png)

为了计算 $f^\lambda$，先求每个格子的钩长。钩长表为：

![例 6.7：形状为 $\lambda=(4,3,2)$ 的钩长表](./例6.7-钩长表.png)

利用公式得

$$
f^\lambda=\frac{9!}{6\cdot5\cdot3\cdot1\cdot4\cdot3\cdot1\cdot2\cdot1}=\frac{362,880}{2,160}=168.
$$

# 第 6 讲（续）

## 6.5 容斥原理

**例 6.8**：令 $S$ 为全集，且 $A,B\subseteq S$。则

$$
\begin{gathered}
|A\cup B|=|A|+|B|-|A\cap B|
\\
|S\setminus(A\cup B)|=|S|-|A|-|B|+|A\cap B|
\end{gathered}
$$

**定理 6.9**：设 $E_1,\ldots,E_r\subseteq S$。则

$$
\left|S\setminus\bigcup_{i\in[r]}E_i\right|=\sum_{I\subseteq[r]}(-1)^{|I|}\left|\bigcap_{i\in I}E_i\right|.
$$

**注 6.10**：若 $I=\varnothing$，则 $|I|=0$，并约定 $\bigcap_{i\in\varnothing}E_i=S$。我们使用 Iverson 括号记号：

- $[s\in A]=1-[s\notin A]$。
- $[s\in A][s\in B]=[s\in A\cap B]$。
- $[s\notin A][s\notin B]=[s\notin A\cup B]$。
- $\displaystyle\sum_{s\in S}[s\in A]=|A|$。

*证明*：

$$
\begin{aligned}
\mathrm{RHS}&=\sum_{I\subseteq[r]}(-1)^{|I|}\left|\bigcap_{i\in I}E_i\right|\\
&=\sum_{I\subseteq[r]}(-1)^{|I|}\sum_{s\in S}\left[s\in\bigcap_{i\in I}E_i\right]\\
&=\sum_{s\in S}\sum_{I\subseteq[r]}(-1)^{|I|}\prod_{i\in I}[s\in E_i]\\
&=\sum_{s\in S}\sum_{I\subseteq[r]}\prod_{i\in I}(-[s\in E_i])\cdot\prod_{j\in[r]\setminus I}1\\
&=\sum_{s\in S}\prod_{i\in[r]}(1-[s\in E_i])\qquad\text{（二项式展开）}\\
&=\sum_{s\in S}\prod_{i\in[r]}[s\notin E_i]\\
&=\sum_{s\in S}\left[s\notin\bigcup_{i\in[r]}E_i\right]\\
&=\left|S\setminus\bigcup_{i\in[r]}E_i\right|=\mathrm{LHS}.
\end{aligned}
$$

**注 6.11**：令 $m=|I|$。

- 该公式可以按交集的大小分组：

  $$
  \mathrm{RHS}=\sum_{m=0}^r(-1)^m\sum_{I\in\binom{[r]}{m}}\left|\bigcap_{i\in I}E_i\right|.
  $$

- **Bonferroni 不等式**：令 $S_m=\displaystyle\sum_{I\in\binom{[r]}{m}}\left|\bigcap_{i\in I}E_i\right|$。部分和在精确值两侧交替：

  - 若 $k$ 为偶数，则 $\displaystyle\mathrm{LHS}\le\sum_{m=0}^k(-1)^mS_m$。
  - 若 $k$ 为奇数，则 $\displaystyle\mathrm{LHS}\ge\sum_{m=0}^k(-1)^mS_m$。

- 由 De Morgan 律，还可以用补集的并表示交集的大小：

  $$
  \begin{aligned}
  \left|\bigcap_{i\in[r]}E_i\right|&=\left|\overline{\bigcup_{i\in[r]}\overline{E_i}}\right|\\
  &=\sum_{I\subseteq[r]}(-1)^{|I|}\left|\bigcap_{i\in I}\overline{E_i}\right|\\
  &=\sum_{I\subseteq[r]}(-1)^{|I|}\left|\overline{\bigcup_{i\in I}E_i}\right|\\
  &=\sum_{I\subseteq[r]}(-1)^{|I|}\left(|S|-\left|\bigcup_{i\in I}E_i\right|\right)\\
  &=\sum_{I\subseteq[r]}(-1)^{|I|-1}\left|\bigcup_{i\in I}E_i\right|.
  \end{aligned}
  $$

**例 6.12（错排）**：令 $d_n$ 表示 $[n]$ 上的错排数，即 $d_n=\left|\{\pi\in S_n:\pi(i)\ne i,\ \forall i\in[n]\}\right|$。令 $E_i=\{\pi\in S_n:\pi(i)=i\}$，即固定 $i$ 的置换集合。于是

$$
d_n=\left|S_n\setminus\bigcup_{i\in[n]}E_i\right|=\sum_{I\subseteq[n]}(-1)^{|I|}\left|\bigcap_{i\in I}E_i\right|.
$$

这里，$\bigcap_{i\in I}E_i=\{\pi\in S_n:\pi(i)=i,\ \forall i\in I\}$。固定 $|I|$ 个元素后，剩下的 $n-|I|$ 个元素可以任意置换。因此，$\left|\bigcap_{i\in I}E_i\right|=(n-|I|)!$。于是

$$
\begin{aligned}
d_n&=\sum_{I\subseteq[n]}(-1)^{|I|}(n-|I|)!\\
&=\sum_{m=0}^n\binom{n}{m}(-1)^m(n-m)!\\
&=\sum_{m=0}^n\frac{n!}{m!(n-m)!}(-1)^m(n-m)!\\
&=n!\sum_{m=0}^n\frac{(-1)^m}{m!}\approx\frac{n!}{e}.
\end{aligned}
$$

**例 6.13（满射）**：从 $[n]$ 到 $[k]$ 的满射数为 $k!\left\{\begin{matrix}n\\k\end{matrix}\right\}$。令 $S$ 为从 $[n]$ 到 $[k]$ 的所有映射集合，则 $|S|=k^n$。令 $E_i=\{f\in S:i\notin\operatorname{im}f\}$，即遗漏陪域元素 $i$ 的映射集合。一个映射为满射，当且仅当它不遗漏任何元素。因此

$$
k!\left\{\begin{matrix}n\\k\end{matrix}\right\}=\left|S\setminus\bigcup_{i\in[k]}E_i\right|=\sum_{I\subseteq[k]}(-1)^{|I|}\left|\bigcap_{i\in I}E_i\right|.
$$

交集 $\bigcap_{i\in I}E_i$ 中的映射为 $f:[n]\to[k]\setminus I$。陪域大小为 $k-|I|$，故这样的映射有 $(k-|I|)^n$ 个。

$$
k!\left\{\begin{matrix}n\\k\end{matrix}\right\}=\sum_{I\subseteq[k]}(-1)^{|I|}(k-|I|)^n=\sum_{m=0}^k\binom{k}{m}(-1)^m(k-m)^n.
$$

**例 6.14（组合恒等式）**：令 $s_n=\sum_{i=0}^n(-1)^i\binom{n}{i}\binom{m+n-i}{k-i}$。考虑集合 $Z=X\sqcup Y$，其中 $|X|=n$、$|Y|=m$。令 $S$ 为 $Z$ 中所有含 $k$ 个元素的子集组成的集合。对每个 $x\in X$，令 $E_x=\{A\in S:x\in A\}$，即子集包含 $x$ 这一性质。我们要计数 $Z$ 中不含 $X$ 的任何元素、且含 $k$ 个元素的子集。这恰好是 $Y$ 中含 $k$ 个元素的子集数，即 $\binom{m}{k}$。由容斥原理：

$$
\left|S\setminus\bigcup_{x\in X}E_x\right|=\sum_{I\subseteq X}(-1)^{|I|}\left|\bigcap_{x\in I}E_x\right|.
$$

交集 $\bigcap_{x\in I}E_x$ 计数的是 $Z$ 中包含 $I$ 的所有元素、且含 $k$ 个元素的子集。还需从 $Z\setminus I$ 中选出剩余的 $k-|I|$ 个元素，而 $|Z\setminus I|=(n+m)-|I|$。因此，$\left|\bigcap_{x\in I}E_x\right|=\binom{n+m-|I|}{k-|I|}$。令 $m=|I|$，从 $0$ 到 $n$ 求和：

$$
s_n=\sum_{m=0}^n\binom{n}{m}(-1)^m\binom{n+m-m}{k-m}=\binom{m}{k}.
$$

原文在此将 $m$ 同时用作 $|Y|$ 和求和指标，存在记号冲突；上式按原记号保留。

# 第 6 讲（续）

## 6.6 容斥原理的推广

**定理 6.15**：令 $K$ 为一个环，$S$ 为一个集合，且 $V=\{\text{所有映射 }f:2^S\to K\}$。对 $\phi,\psi\in\operatorname{End}_K(V)$，定义

$$
(\phi f)(T)=\sum_{T\subseteq Y}f(Y),\qquad (\psi f)(T)=\sum_{T\subseteq Y}(-1)^{|Y|-|T|}f(Y)
$$

对所有 $T\in2^S$ 均成立。则 $\psi=\phi^{-1}$。

*证明*：

$$
\begin{aligned}
(\psi\phi f)(T)&=\sum_{T\subseteq Y}(-1)^{|Y|-|T|}(\phi f)(Y)\\
&=\sum_{T\subseteq Y}(-1)^{|Y|-|T|}\sum_{Y\subseteq Z}f(Z)\\
&=\sum_{T\subseteq Z}\left(\sum_{T\subseteq Y\subseteq Z}(-1)^{|Y|-|T|}\right)f(Z)\\
&=f(T).
\end{aligned}
$$

注：内层求和为 $\displaystyle\sum_{A\subseteq(Z\setminus T)}(-1)^{|A|}$。除非 $Z\setminus T=\varnothing$（即 $Z=T$），否则该和为 $0$；在 $Z=T$ 时，该和为 $1$。反向的复合类似。$\square$

令 $\mathcal{P}$ 为一个性质集合。定义：

- $f_{=}(T):=\#\{\text{满足 }T\text{ 中性质、但不满足 }\mathcal{P}\setminus T\text{ 中任何性质的对象}\}$；
- $f_{\ge}(T):=\#\{\text{满足 }T\text{ 中性质的对象}\}$。

则 $f_{\ge}=\phi f_{=}$ 且 $f_{=}=\psi f_{\ge}$。

**例 6.16**：令 $E_i\subseteq S$，且 $p_i=\{\text{属于 }E_i\text{ 这一性质}\}$。则

$$
\begin{gathered}
f_{\ge}(T)=\left|\bigcap_{p_i\in T}E_i\right|,
\\
\begin{aligned}
f_{=}(T)&=\sum_{T\subseteq Y}(-1)^{|Y|-|T|}f_{\ge}(Y)\\
&=\sum_{T\subseteq Y}(-1)^{|Y|-|T|}\left|\bigcap_{p_i\in Y}E_i\right|.
\end{aligned}
\end{gathered}
$$

因此，容斥原理就是 $f_{=}(\varnothing)$。

**例 6.17**：令 $\phi(n):=\#\{k\in[n]:\gcd(k,n)=1\}$。令 $\mathcal{P}:=\{p:p\mid n\}$ 为 $n$ 的素因子集合，并令 $E_p:=\{k\in[n]:p\mid k\}$。则

$$
\begin{aligned}
\phi(n)&=\sum_{I\subseteq\mathcal{P}}(-1)^{|I|}\left|\bigcap_{p\in I}E_p\right|\\
&=\sum_{I\subseteq\mathcal{P}}(-1)^{|I|}\frac{n}{\prod_{p\in I}p}\\
&=n\prod_{p\in\mathcal{P}}\left(1-\frac1p\right).
\end{aligned}
$$

**定理 6.18**：$\displaystyle\sum_{d\mid n}\phi(d)=n$。

*证明*：考察以下双射：

$$
\{k\in[n]:\gcd(k,n)=d\}\simeq\{k'\in[n/d]:\gcd(k',n/d)=1\}.
$$

对所有 $d\mid n$ 的集合基数求和，即得结论。$\square$

# 第 6 讲（续）

## 6.7 莫比乌斯变换

**定义 6.19**：定义莫比乌斯函数：

$$
\mu(n)=\begin{cases}0,&\text{若 }n\text{ 不是无平方因子数},\\[4pt](-1)^r,&\text{若 }n\text{ 是无平方因子数，且 }n=p_1\cdots p_r.\end{cases}
$$

**定理 6.20**：$\sum_{d\mid n}\mu(d)=[n=1]$，其中 $n=p_1^{d_1}\cdots p_r^{d_r}$。

*证明*：

$$
\begin{aligned}
\sum_{d\mid n}\mu(d)
&=\sum_{e_i\le d_i}\mu\left(\prod_i p_i^{e_i}\right)\\
&=\sum_{e_i\in\{0,1\}}\mu\left(\prod_i p_i^{e_i}\right)\\
&=\sum_{e_i\in\{0,1\}}(-1)^{e_1+\cdots+e_r}\\
&=(1-1)^r=[r=0]=[n=1].
\end{aligned}
$$

$\square$

**定理 6.21（莫比乌斯反演）**：令 $f,g:\mathbb{Z}_{>0}\to K$，则 $f(n)=\sum_{d\mid n}g(d)$ 当且仅当 $g(n)=\sum_{d\mid n}\mu(d)f\left(\dfrac nd\right)$。

*证明*（$\Leftarrow$）：

$$
\begin{aligned}
\sum_{d\mid n}g(d)
&=\sum_{d\mid n}\sum_{k\mid d}\mu(k)f\left(\frac dk\right)\\
&=\sum_{k\mid n}\mu(k)\sum_{\substack{k\mid d\\d\mid n}}f\left(\frac dk\right)\qquad\text{（令 }d=km\text{，则 }m\mid\dfrac nk\text{）}\\
&=\sum_{k\mid n}\mu(k)\sum_{m\mid n/k}f(m)\\
&=\sum_{m\mid n}f(m)\sum_{k\mid n/m}\mu(k)\\
&=\sum_{m\mid n}f(m)\left[\frac nm=1\right]=f(n).
\end{aligned}
$$

（$\Rightarrow$）：

$$
\begin{aligned}
\sum_{d\mid n}\mu(d)f\left(\frac nd\right)
&=\sum_{d\mid n}\mu(d)\sum_{k\mid n/d}g(k)\\
&=\sum_{k\mid n}g(k)\sum_{d\mid n/k}\mu(d)\\
&=\sum_{k\mid n}g(k)\left[\frac nk=1\right]=g(n).
\end{aligned}
$$

$\square$

**例 6.22**：令 $\Sigma$ 为一个字母表。

- $N(n):=\#\{\text{在 }\Sigma\text{ 上长度为 }n\text{ 的项链（Necklaces）}\}$；
- $M(n):=\#\{\text{在 }\Sigma\text{ 上长度为 }n\text{ 的非周期项链（Lyndon 词）}\}$。

二者关系如下：

1. $\displaystyle N(n)=\sum_{d\mid n}M(d)$。
2. $\displaystyle |\Sigma|^n=\sum_{d\mid n}dM(d)$。

对 (2) 应用莫比乌斯反演：

$$
nM(n)=\sum_{d\mid n}\mu\left(\frac nd\right)|\Sigma|^d\quad\Longrightarrow\quad M(d)=\frac1d\sum_{e\mid d}\mu\left(\frac de\right)|\Sigma|^e.
$$
