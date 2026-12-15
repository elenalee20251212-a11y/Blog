---
title: $\mathbb{Q}[z]$ 的基变换：幂与下降阶乘
date: 2026-10-16
tags:
category: mathematics/combinatorics/combinatorics-course-notes
order: 3
---

# 第 3 讲

## 3.1 $\mathbb{Q}[z]$ 的基变换

**定理 3.1（幂表示为下降阶乘之和）**：对任意非负整数 $n$，恒等式$$z^n=\sum_{k=0}^{n}\left\{\begin{matrix}n\\k\end{matrix}\right\}z^{\underline{k}}$$

成立，其中 $z^{\underline{k}}=z(z-1)\cdots(z-k+1)$ 是下降阶乘.

*证明*：我们给出两种证明：一种是用归纳法进行代数证明，另一种是组合证明。

**1. 数学归纳法证明**

**基步**：当 $n=0$ 时，恒等式为 $z^0=\left\{\begin{smallmatrix}0\\0\end{smallmatrix}\right\}z^{\underline{0}}$。左端为 $1$，右端为 $1\times1=1$，故基步成立。

**归纳步**：假设对某个整数 $n\ge0$，公式成立：$$z^n=\sum_{k=0}^{n}\left\{\begin{matrix}n\\k\end{matrix}\right\}z^{\underline{k}}$$我们要证明公式对 $n+1$ 也成立。将归纳假设两边乘以 $z$：

$$
\begin{aligned}
z^{n+1}&=z\cdot z^n=z\sum_{k=0}^{n}\left\{\begin{matrix}n\\k\end{matrix}\right\}z^{\underline{k}}\\
&=\sum_{k=0}^{n}\left\{\begin{matrix}n\\k\end{matrix}\right\}\bigl(z\cdot z^{\underline{k}}\bigr)
\end{aligned}
$$

利用恒等式 $z\cdot z^{\underline{k}}=(z-k+k)z^{\underline{k}}=(z-k)z^{\underline{k}}+kz^{\underline{k}}=z^{\underline{k+1}}+kz^{\underline{k}}$，得到：

$$
\begin{aligned}
z^{n+1}&=\sum_{k=0}^{n}\left\{\begin{matrix}n\\k\end{matrix}\right\}\bigl(z^{\underline{k+1}}+kz^{\underline{k}}\bigr)\\
&=\sum_{k=0}^{n}\left\{\begin{matrix}n\\k\end{matrix}\right\}z^{\underline{k+1}}+\sum_{k=0}^{n}k\left\{\begin{matrix}n\\k\end{matrix}\right\}z^{\underline{k}}.
\end{aligned}
$$

在第一个和式中令 $j=k+1$，则该和式变为 $\sum_{j=1}^{n+1}\left\{\begin{smallmatrix}n\\j-1\end{smallmatrix}\right\}z^{\underline{j}}$。将 $j$ 重新记为 $k$，可得：

$$
z^{n+1}=\sum_{k=1}^{n+1}\left\{\begin{matrix}n\\k-1\end{matrix}\right\}z^{\underline{k}}+\sum_{k=0}^{n}k\left\{\begin{matrix}n\\k\end{matrix}\right\}z^{\underline{k}}.
$$

现在合并两个求和。注意 $\left\{\begin{smallmatrix}n\\-1\end{smallmatrix}\right\}=0$，且第二个和式中 $k=0$ 的项为零。此外，当 $k=n+1$ 时，第二个和式对应的项为零，因为 $\left\{\begin{smallmatrix}n\\n+1\end{smallmatrix}\right\}=0$。因此可以令求和指标从 $k=0$ 到 $n+1$：

$$
z^{n+1}=\sum_{k=0}^{n+1}\left(\left\{\begin{matrix}n\\k-1\end{matrix}\right\}+k\left\{\begin{matrix}n\\k\end{matrix}\right\}\right)z^{\underline{k}}.
$$

利用第二类斯特林数的递推关系 $\left\{\begin{smallmatrix}n+1\\k\end{smallmatrix}\right\}=k\left\{\begin{smallmatrix}n\\k\end{smallmatrix}\right\}+\left\{\begin{smallmatrix}n\\k-1\end{smallmatrix}\right\}$，得到：$$z^{n+1}=\sum_{k=0}^{n+1}\left\{\begin{matrix}n+1\\k\end{matrix}\right\}z^{\underline{k}}.$$归纳完成.

**2. 组合证明**

设 $[n]=\{1,2,\ldots,n\}$，并设 $[z]=\{1,2,\ldots,z\}$，其中 $z$ 是满足 $z\ge n$ 的整数。通过两种方式计数映射 $f:[n]\to[z]$，即可证明该恒等式。

这类映射的总数显然为 $z^n$，即恒等式左端。对于右端，我们按像的大小 $|\operatorname{im}(f)|=k$ 对这些映射分类。

映射 $f:[n]\to[z]$ 可通过以下两步构造：

1. **划分定义域**：将定义域 $[n]$ 划分成 $k$ 个非空子集。同一子集中的元素都映到陪域中的同一个元素。按定义，将 $[n]$ 划分成 $k$ 个非空子集的方法数为 $\left\{\begin{smallmatrix}n\\k\end{smallmatrix}\right\}$。
2. **选取像并建立映射**：从陪域 $[z]$ 中选取 $k$ 个不同元素作为映像。这给出从上述 $k$ 个子集到 $[z]$ 的单射。选出这 $k$ 个元素并将它们分配给 $k$ 个子集的方法数，等于 $[z]$ 中长度为 $k$ 的无重复有序组数，即 $z^{\underline{k}}=\binom{z}{k}k!$。

下图表示这一分解：$\pi$ 将 $[n]$ 中的元素映到其所属的划分子集，$i$ 再将这些子集单射地映到 $[z]$。

```tikz {embedFontCss=true}
\begin{tikzcd}
{\left[n\right]} \arrow[r,"f"] \arrow[d, two heads,"\pi"'] & {\left[z\right]} \\
\{B_1,\ldots,B_k\} \arrow[ur, hook,"i"'] &
\end{tikzcd}
```

根据乘法原理，对于固定的像大小 $k$，映射数为 $\left\{\begin{smallmatrix}n\\k\end{smallmatrix}\right\}z^{\underline{k}}$。对所有可能的 $k$（从 $0$ 到 $n$）求和，得到映射总数：$$z^n=\sum_{k=0}^{n}\left\{\begin{matrix}n\\k\end{matrix}\right\}z^{\underline{k}}$$根据多项式恒等原理，这个对所有整数 $z\ge n$ 成立的等式，对所有复数 $z$ 也成立。$\square$

**推论 3.2**：幂 $z^n$ 也可以用上升阶乘表示。

*证明*：在定理中将 $z$ 替换为 $-z$：$$(-z)^n=\sum_{k=0}^{n}\left\{\begin{matrix}n\\k\end{matrix}\right\}(-z)^{\underline{k}}.$$左端为 $(-1)^n z^n$。对于右端，我们考察下降阶乘项：

$$
\begin{aligned}
(-z)^{\underline{k}}&=(-z)(-z-1)\cdots(-z-k+1)\\
&=(-1)^k z(z+1)\cdots(z+k-1)\\
&=(-1)^k z^{\overline{k}},
\end{aligned}
$$

其中 $z^{\overline{k}}=z(z+1)\cdots(z+k-1)$ 是上升阶乘。代回上式，得到 $(-1)^n z^n=\sum_{k=0}^{n}\left\{\begin{smallmatrix}n\\k\end{smallmatrix}\right\}(-1)^kz^{\overline{k}}$。两边乘以 $(-1)^n$，可得$$z^n=\sum_{k=0}^{n}(-1)^{n-k}\left\{\begin{matrix}n\\k\end{matrix}\right\}z^{\overline{k}}.$$

**定理 3.3（无符号第一类斯特林数的递推关系）**：对整数 $n\ge k\ge1$，有递推关系$$\left[{n\atop k}\right]=(n-1)\left[{n-1\atop k}\right]+\left[{n-1\atop k-1}\right].$$

*证明*：给出一个组合证明。按定义，$\left[{n\atop k}\right]$ 计数将 $n$ 个不同元素排成 $k$ 个非空互不相交循环的方式（即 $[n]$ 中恰有 $k$ 个循环的置换）。考察元素 $n$ 的位置，分为两个互斥情形：

- **情形 1**：元素 $n$ 单独构成一个循环，即循环为 $(n)$。其余 $n-1$ 个元素必须排成 $k-1$ 个循环，方法数为 $\left[{n-1\atop k-1}\right]$。
- **情形 2**：元素 $n$ 与其他元素处于同一个循环。先将 $n-1$ 个元素 $\{1,2,\ldots,n-1\}$ 排成 $k$ 个循环，有 $\left[{n-1\atop k}\right]$ 种方式。接着把元素 $n$ 插入现有循环之一。对任意一种 $n-1$ 个元素的排列，共有 $n-1$ 个插入位置：对于循环 $(c_1,c_2,\ldots,c_m)$，可以将 $n$ 放在其中任一元素之后；所有循环的长度之和为 $n-1$。根据乘法原理，这种情形的方法数为 $(n-1)\left[{n-1\atop k}\right]$。

根据加法原理，将两种情形的数目相加，得到所需递推关系。$\square$

**定理 3.4（上升阶乘的多项式展开）**：对任意非负整数 $n$，有恒等式

$$
z^{\overline{n}}=\sum_{k=0}^{n}\left[{n\atop k}\right]z^k
$$

其中 $z^{\overline{n}}=z(z+1)\cdots(z+n-1)$ 是上升阶乘。

> 组合意义可以这么考虑: 给循环染上 $z$ 种颜色, 考虑挨个加进来新元素, 组成新循环并染色/插入已有循环, 总数就是 $z(z+1)\cdots$ ; 反过来先考虑循环数量 $k$ 就是右边求和式.

*证明*：对 $n$ 作数学归纳。

**基步**：当 $n=0$ 时，$z^{\overline{0}}=1$。右端为 $\left[{0\atop0}\right]z^0=1\times1=1$，故等式成立。

**归纳步**：假设对某个整数 $n\ge0$，公式成立：$$z^{\overline{n}}=\sum_{k=0}^{n}\left[{n\atop k}\right]z^k$$我们要证明公式对 $n+1$ 也成立。从 $z^{\overline{n+1}}$ 的定义出发：

$$
\begin{aligned}
z^{\overline{n+1}}&=z^{\overline n}(z+n)\\
&=\left(\sum_{k=0}^{n}\left[{n\atop k}\right]z^k\right)(z+n)\qquad\text{（归纳假设）}\\
&=\sum_{k=0}^{n}\left[{n\atop k}\right]z^{k+1}+\sum_{k=0}^{n}n\left[{n\atop k}\right]z^k.
\end{aligned}
$$

在第一个和式中令 $j=k+1$，该和式变为 $\sum_{j=1}^{n+1}\left[{n\atop j-1}\right]z^j$。将 $j$ 重新记为 $k$，得到：$$z^{\overline{n+1}}=\sum_{k=1}^{n+1}\left[{n\atop k-1}\right]z^k+\sum_{k=0}^{n}n\left[{n\atop k}\right]z^k.$$利用 $\left[{n\atop-1}\right]=0$ 和 $\left[{n\atop n+1}\right]=0$，可将两式合并为从 $k=0$ 到 $n+1$ 的一个和式：$$z^{\overline{n+1}}=\sum_{k=0}^{n+1}\left(\left[{n\atop k-1}\right]+n\left[{n\atop k}\right]\right)z^k.$$

利用递推关系 $\left[{n+1\atop k}\right]=\left[{n\atop k-1}\right]+n\left[{n\atop k}\right]$，得到：$$z^{\overline{n+1}}=\sum_{k=0}^{n+1}\left[{n+1\atop k}\right]z^k.$$归纳完成。$\square$

**推论 3.5**：下降阶乘 $z^{\underline{n}}$ 可表示为$$z^{\underline{n}}=\sum_{k=0}^{n}(-1)^{n-k}\left[{n\atop k}\right]z^k.$$

*证明*：利用恒等式 $z^{\underline{n}}=(-1)^n(-z)^{\overline{n}}$，在前一定理中以 $-z$ 替换 $z$：$$z^{\underline n}=(-1)^n\sum_{k=0}^{n}\left[{n\atop k}\right](-z)^k=\sum_{k=0}^{n}\left[{n\atop k}\right](-1)^{n+k}z^k=\sum_{k=0}^{n}(-1)^{n-k}\left[{n\atop k}\right]z^k.$$

$\square$

**定理 3.6（Lah 数的递推关系）**：对整数 $n\ge k\ge1$，Lah 数 $L(n,k)$ 满足递推关系

$$
L(n,k)=L(n-1,k-1)+(n+k-1)L(n-1,k).
$$

*证明*：给出一个组合证明。按定义，$L(n,k)$ 计数将集合 $[n]=\{1,2,\ldots,n\}$ 划分成 $k$ 个非空子集，并分别在每个子集上赋予线序的方式。每个带线序的子集可看作一个列表。考察元素 $n$ 的位置，分为两个互斥情形：

- **情形 1**：元素 $n$ 单独构成一个列表，即列表为 $(n)$。其余 $n-1$ 个元素必须划分成 $k-1$ 个非空子集，并分别赋予线序，方法数按定义为 $L(n-1,k-1)$。
- **情形 2**：元素 $n$ 与其他元素放在同一个列表中。先将集合 $[n-1]$ 划分成 $k$ 个非空子集，并分别赋予线序，有 $L(n-1,k)$ 种方式。对于任一这样的划分，把元素 $n$ 插入这 $k$ 个列表之一。若某个列表的长度为 $m$，则有 $m+1$ 个可插入位置（首元素之前、任意两个相邻元素之间、末元素之后）。若这 $k$ 个列表的长度分别为 $m_1,m_2,\ldots,m_k$，则元素总数为 $\sum m_i=n-1$。插入 $n$ 的位置总数为：

  $$
  \sum_{i=1}^{k}(m_i+1)=\left(\sum_{i=1}^{k}m_i\right)+\left(\sum_{i=1}^{k}1\right)=(n-1)+k.
  $$

  根据乘法原理，此情形的方法数为 $(n+k-1)L(n-1,k)$。

根据加法原理，将两种情形的数目相加，得到所需递推关系：$$L(n,k)=L(n-1,k-1)+(n+k-1)L(n-1,k).$$

$\square$

**定理 3.7（上升阶乘与下降阶乘的联系）**：对任意非负整数 $n$，有恒等式$$z^{\overline n}=\sum_{k=0}^{n}L(n,k)z^{\underline k}.$$

> 这个的组合意义是, 把 $n$ 个有编号的球在 $z$ 个有编号的盒子, 盒子里面考虑不同排列顺序. 左边是每插入一个球增加一个插入位置, 所以是上升幂; 右边是先分成 $k$ 个排列, 再把这些排列放到对应的盒子里 ( 后者是下降幂 ).

> 或者继续按上面循环的分类, 按用到的颜色数量 $k$ 分类就是右边的求和 ( 排列有唯一循环分解 , 因此每个颜色分别的计数都相当于排列数 ).

*证明*：对 $n$ 作数学归纳。

**基步**：当 $n=0$ 时，左端为 $z^{\overline0}=1$，右端为 $L(0,0)z^{\underline0}=1\times1=1$，故等式成立。

**归纳步**：假设对某个整数 $n\ge0$，公式成立：$$z^{\overline n}=\sum_{k=0}^{n}L(n,k)z^{\underline k}.$$我们要证明公式对 $n+1$ 也成立。从 $z^{\overline{n+1}}$ 的定义出发：

$$
\begin{aligned}
z^{\overline{n+1}}&=z^{\overline n}(z+n)\\
&=\left(\sum_{k=0}^{n}L(n,k)z^{\underline k}\right)(z+n)\qquad\text{（归纳假设）}\\
&=\sum_{k=0}^{n}L(n,k)z\cdot z^{\underline k}+\sum_{k=0}^{n}nL(n,k)z^{\underline k}.
\end{aligned}
$$

利用恒等式 $z\cdot z^{\underline k}=z^{\underline{k+1}}+kz^{\underline k}$，得到：

$$
\begin{aligned}
z^{\overline{n+1}}&=\sum_{k=0}^{n}L(n,k)\bigl(z^{\underline{k+1}}+kz^{\underline k}\bigr)+\sum_{k=0}^{n}nL(n,k)z^{\underline k}\\
&=\sum_{k=0}^{n}L(n,k)z^{\underline{k+1}}+\sum_{k=0}^{n}(n+k)L(n,k)z^{\underline k}.
\end{aligned}
$$

在第一个和式中重新编号，令 $j=k+1$，该和式变为 $\sum_{j=1}^{n+1}L(n,j-1)z^{\underline j}$。将 $j$ 重新记为 $k$，得$$z^{\overline{n+1}}=\sum_{k=1}^{n+1}L(n,k-1)z^{\underline k}+\sum_{k=0}^{n}(n+k)L(n,k)z^{\underline k}.$$

利用边界条件 $L(n,-1)=0$ 和 $L(n,n+1)=0$，可将两式合并为从 $k=0$ 到 $n+1$ 的一个和式：$$z^{\overline{n+1}}=\sum_{k=0}^{n+1}\bigl(L(n,k-1)+(n+k)L(n,k)\bigr)z^{\underline k}.$$利用 Lah 数递推关系 $L(n+1,k)=L(n,k-1)+(n+k)L(n,k)$，得到：$$z^{\overline{n+1}}=\sum_{k=0}^{n+1}L(n+1,k)z^{\underline k}.$$归纳完成。$\square$

**推论 3.8**：下降阶乘 $z^{\underline n}$ 可以用上升阶乘表示为$$z^{\underline n}=\sum_{k=0}^{n}(-1)^{n-k}L(n,k)z^{\overline k}.$$

*证明*：利用恒等式 $z^{\underline n}=(-1)^n(-z)^{\overline n}$，在前一定理中以变量 $-z$ 替换 $z$：$$(-z)^{\overline n}=\sum_{k=0}^{n}L(n,k)(-z)^{\underline k}.$$注意到 $(-z)^{\underline k}=(-1)^kz^{\overline k}$。代入上式，得到$$(-z)^{\overline n}=\sum_{k=0}^{n}L(n,k)(-1)^kz^{\overline k}.$$再将其代回最初的恒等式，得到

$$
\begin{aligned}
z^{\underline n}&=(-1)^n\sum_{k=0}^{n}L(n,k)(-1)^kz^{\overline k}\\
&=\sum_{k=0}^{n}L(n,k)(-1)^{n+k}z^{\overline k}.
\end{aligned}
$$

由于 $(-1)^{n+k}=(-1)^{n-k}$，即得所需结果：$$z^{\underline n}=\sum_{k=0}^{n}(-1)^{n-k}L(n,k)z^{\overline k}.$$ $\square$

**引理 3.9（Vandermonde 恒等式的下降阶乘类比）**：对非负整数 $n$，有恒等式

$$
(x+y)^{\underline n}=\sum_{k=0}^{n}\binom{n}{k}x^{\underline k}y^{\underline{n-k}}.
$$

*证明*：对 $n$ 作数学归纳。

**基步**：当 $n=0$ 时，左端为 $(x+y)^{\underline0}=1$，右端为 $\binom00x^{\underline0}y^{\underline0}=1\cdot1\cdot1=1$，故等式成立。

**归纳步**：假设公式对某个整数 $n\ge0$ 成立。我们要证明它对 $n+1$ 也成立。从下降阶乘的递推关系出发：

$$
\begin{aligned}
(x+y)^{\underline{n+1}}&=(x+y-n)(x+y)^{\underline n}\\
&=(x+y-n)\sum_{k=0}^{n}\binom{n}{k}x^{\underline k}y^{\underline{n-k}}\qquad\text{（归纳假设）}.
\end{aligned}
$$

将 $x+y-n$ 拆为 $(x-k)+(y-(n-k))$：

$$
\begin{aligned}
(x+y)^{\underline{n+1}}&=\sum_{k=0}^{n}\binom{n}{k}\bigl((x-k)+(y-(n-k))\bigr)x^{\underline k}y^{\underline{n-k}}\\
&=\sum_{k=0}^{n}\binom{n}{k}(x-k)x^{\underline k}y^{\underline{n-k}}+\sum_{k=0}^{n}\binom{n}{k}x^{\underline k}(y-(n-k))y^{\underline{n-k}}.
\end{aligned}
$$

利用恒等式 $z^{\underline{m+1}}=(z-m)z^{\underline m}$，两个和式化为：$$(x+y)^{\underline{n+1}}=\sum_{k=0}^{n}\binom{n}{k}x^{\underline{k+1}}y^{\underline{n-k}}+\sum_{k=0}^{n}\binom{n}{k}x^{\underline k}y^{\underline{n-k+1}}.$$在第一个和式中令 $j=k+1$，得到 $\sum_{j=1}^{n+1}\binom{n}{j-1}x^{\underline j}y^{\underline{n+1-j}}$。将 $j$ 重新记为 $k$：$$(x+y)^{\underline{n+1}}=\sum_{k=1}^{n+1}\binom{n}{k-1}x^{\underline k}y^{\underline{n+1-k}}+\sum_{k=0}^{n}\binom{n}{k}x^{\underline k}y^{\underline{n+1-k}}.$$约定当 $m<0$ 或 $m>n$ 时 $\binom{n}{m}=0$，便可将上式写成从 $k=0$ 到 $n+1$ 的单个和式。再利用 Pascal 恒等式，得到：

$$
\begin{aligned}
(x+y)^{\underline{n+1}}&=\sum_{k=0}^{n+1}\left(\binom{n}{k-1}+\binom{n}{k}\right)x^{\underline k}y^{\underline{n+1-k}}\\
&=\sum_{k=0}^{n+1}\binom{n+1}{k}x^{\underline k}y^{\underline{n+1-k}}.
\end{aligned}
$$

归纳完成。

**组合证明**：设 $x$ 和 $y$ 为整数。项 $(x+y)^{\underline n}$ 计数从 $x+y$ 人中选出 $n$ 人并将他们安排到 $n$ 个不同位置上的方式。

也可以先将这 $x+y$ 人分成一组 $x$ 人和一组 $y$ 人来计数。假设从第一组中选出 $k$ 人、从第二组中选出 $n-k$ 人填入这 $n$ 个位置。方法数如下：

1. 选择 $n$ 个位置中的哪 $k$ 个由第一组的人占据：有 $\binom{n}{k}$ 种方式。
2. 从第一组 $x$ 人中选出 $k$ 人并将他们分配到这 $k$ 个位置：有 $x^{\underline k}$ 种方式。
3. 从第二组 $y$ 人中选出 $n-k$ 人并将他们分配到其余 $n-k$ 个位置：有 $y^{\underline{n-k}}$ 种方式。

根据乘法原理，对固定的 $k$，方法数为 $\binom{n}{k}x^{\underline k}y^{\underline{n-k}}$。对所有可能的 $k$（从 $0$ 到 $n$）求和，得到方法总数：$$\sum_{k=0}^{n}\binom{n}{k}x^{\underline k}y^{\underline{n-k}}.$$由于等式两边计数的是同一数量，该恒等式对整数 $x,y$ 成立。它是一个多项式恒等式，因此对所有复数 $x,y$ 也成立。$\square$

在多项式向量空间 $\mathbb{Q}[z]$ 中，有三个重要的基：标准基 $\{z^n\}$、下降阶乘基 $\{z^{\underline n}\}$ 和上升阶乘基 $\{z^{\overline n}\}$。前面建立的定理和推论给出了它们之间的基变换。可用下图概括：

```tikz {embedFontCss=true}
\begin{tikzcd}[row sep=6em, column sep=7em]
& \{z^n\}
  \arrow[dl, shift left=0.7ex,
    "{\genfrac{[}{]}{0pt}{}{n}{k}}"]
  \arrow[dr, shift right=0.7ex,
    "{(-1)^{n-k}\genfrac{[}{]}{0pt}{}{n}{k}}"']
& \\
\{z^{\overline{n}}\}
  \arrow[ur, shift left=0.7ex,
    "{(-1)^{n-k}\genfrac{\{}{\}}{0pt}{}{n}{k}}"]
  \arrow[rr, shift right=0.7ex, "{(-1)^{n-k}L(n,k)}"']
&&
\{z^{\underline{n}}\}
  \arrow[ul, shift right=0.7ex,
    "{\genfrac{\{}{\}}{0pt}{}{n}{k}}"']
  \arrow[ll, shift right=0.7ex, "{L(n,k)}"']
\end{tikzcd}
```

该图说明，这些基变换矩阵互为逆矩阵。例如，将从 $\{z^{\overline n}\}$ 到 $\{z^n\}$ 的变换（矩阵元素为 $\left\{\begin{smallmatrix}n\\k\end{smallmatrix}\right\}$）与从 $\{z^n\}$ 到 $\{z^{\overline n}\}$ 的变换（矩阵元素为 $\left[{n\atop k}\right]$）复合，必须得到恒等矩阵。这给出以下基本恒等式 ( 第一个来自左上先下后上, 第二个来自先上后下, 右上则会给出相同的关系, 不过 $(-1)^{n-k}$ 和 $(-1)^{k-m}$ 互换, 因为 $n=m$ 时候都是 $0$ 所以没有符号问题 )：

- **斯特林数正交关系（I）**：$\displaystyle\sum_{k=m}^{n}\left\{\begin{smallmatrix}n\\k\end{smallmatrix}\right\}\left[{k\atop m}\right](-1)^{n-k}=\delta_{nm}$ .
- **斯特林数正交关系（II）**：$\displaystyle\sum_{k=m}^{n}\left[{n\atop k}\right]\left\{\begin{smallmatrix}k\\m\end{smallmatrix}\right\}(-1)^{k-m}=\delta_{nm}$ .
- **Lah 数对合关系**：$\displaystyle\sum_{k=m}^{n}L(n,k)L(k,m)(-1)^{n-k}=\delta_{nm}$ .
- **Lah 数的基变换系数公式**：$\displaystyle L(n,m)=\sum_{k=m}^{n}\left[{n\atop k}\right]\left\{\begin{smallmatrix}k\\m\end{smallmatrix}\right\}$ .

## 3.2 形式幂级数

**定义 3.10**：贝尔数记为 $B_n$，定义为集合 $[n]:=\{1,2,\ldots,n\}$ 的集合划分数。

**命题 3.11**：贝尔数是第二类斯特林数之和：$$B_n=\sum_{k=0}^{n}\left\{\begin{matrix}n\\k\end{matrix}\right\}.$$

**命题 3.12（递推关系）**：贝尔数满足以下递推关系：$$B_{n+1}=\sum_{k=0}^{n}\binom{n}{k}B_k.$$

*证明*：给出一个组合论证。按定义，$B_{n+1}$ 是将集合 $\{1,2,\ldots,n+1\}$ 划分的方式数。

考察包含元素 $n+1$ 的子集。设该子集还包含 $\{1,2,\ldots,n\}$ 中的 $k$ 个元素。选出这 $k$ 个元素有 $\binom{n}{k}$ 种方式。这个子集的大小为 $k+1$。将剩下的 $n-k$ 个元素划分为若干非空子集。按定义，有 $B_{n-k}$ 种方式。

根据乘法原理，对固定的 $k$，这样的划分有 $\binom{n}{k}B_{n-k}$ 种。$k$ 可以从 $0$（元素 $n+1$ 单独构成一个子集）取到 $n$（所有元素都在同一个子集中），因此对所有可能的 $k$ 求和，得$$B_{n+1}=\sum_{k=0}^{n}\binom{n}{k}B_{n-k}.$$

为得到命题中的形式，作指标变换 $j=n-k$。当 $k$ 从 $0$ 取到 $n$ 时，$j$ 从 $n$ 取到 $0$。求和顺序不影响结果，因此$$B_{n+1}=\sum_{j=0}^{n}\binom{n}{n-j}B_j.$$利用恒等式 $\binom{n}{n-j}=\binom{n}{j}$，即得$$B_{n+1}=\sum_{j=0}^{n}\binom{n}{j}B_j,$$这正是所需结论。$\square$

**引导性问题**：$(1-z)^{-1}$ 有什么含义？答案取决于我们所处的代数结构，也就是环。

例如，在形式幂级数环中，有微积分中熟悉的恒等式；这里纯粹形式地处理，不考虑收敛性：$$(1-z)(1+z+z^2+\cdots)=(1+z+z^2+\cdots)-(z+z^2+z^3+\cdots)=1.$$因此，在这个语境下，$(1-z)^{-1}=\sum_{n=0}^{\infty}z^n$。

然而，如果我们在允许负次幂的形式 Laurent 级数环中工作，则还存在另一个逆元：$$(1-z)(-z^{-1}-z^{-2}-\cdots)=(-z^{-1}-z^{-2}-\cdots)-(-1-z^{-1}-z^{-2}-\cdots)=1.$$在此语境下，$(1-z)^{-1}=-\sum_{n=1}^{\infty}z^{-n}$。

本课程将关注第一种情形，由此引出形式幂级数环的定义。

**定义 3.13（形式幂级数环）**：复数域上的形式幂级数环记为 $\mathbb{C}[[z]]$，其元素为如下形式的表达式：$$\mathbb{C}[[z]]:=\left\{\sum_{n=0}^{\infty}a_nz^n\ \middle|\ a_n\in\mathbb{C}\text{ 对所有 }n\ge0\right\}.$$该集合配备形式的加法、乘法、微分等运算，这些运算纯粹按代数方式定义。

**注 3.14（“有限性”条件）**：

1. $\mathbb{C}[[z]]$ 中的所有运算都有良好定义，因为所得级数中 $z^k$ 的系数，只需对输入级数的系数进行有限次算术运算即可计算。例如，若 $f(z)=\sum a_nz^n$、$g(z)=\sum b_nz^n$，则乘积 $f(z)g(z)$ 中 $z^k$ 的系数由有限和 $[z^k](fg)=\sum_{i=0}^{k}a_i b_{k-i}$ 给出。

2. 为方便起见，我们有时使用形式 Laurent 级数环 $\mathbb{C}((z))$，它由只有有限个负次幂项的级数构成：$$\mathbb{C}((z)):=\left\{\sum_{n=n_0}^{\infty}a_nz^n\ \middle|\ n_0\in\mathbb{Z},\ a_n\in\mathbb{C}\right\}.$$

**例 3.15（有无良好定义的运算）**：表达式 $f(z)=\sum_{n=0}^{\infty}\left(\frac12\right)^nz^n$ 是 $\mathbb{C}[[z]]$ 中完全合法的元素。“形式”的意思是，我们不关心该级数对任何 $z\ne0$ 是否收敛。

然而，级数的无穷求和运算并非总有良好定义。例如，考虑级数 $f_k(z)=z^k$（$k=0,1,2,\ldots$）的无穷和。所得常数项为 $1+0+0+\cdots=1$，$z^1$ 项为 $0+1+0+\cdots=1$，这看起来没有问题。但若考虑级数 $g_k(z)=1$（$k=0,1,2,\ldots$）的无穷和，则 $\sum_{k=0}^{\infty}g_k(z)$ 的常数项为 $1+1+1+\cdots$，这是一个没有定义的数值无穷和。

**命题 3.16（形式幂级数的复合）**：设 $f(z)=\sum_{n=0}^{\infty}f_nz^n$ 和 $g(z)=\sum_{n=0}^{\infty}g_nz^n$ 属于 $\mathbb{C}[[z]]$。复合 $f(g(z))$ 有良好定义，当且仅当 $g(0)=0$（即 $g_0=0$），或者 $f(z)$ 是多项式。

**注 3.17（复合中的系数提取）**：用 $[z^m]f(z)$ 表示 $f(z)$ 中 $z^m$ 的系数。若 $g(0)=0$，则 $f(g(z))$ 中 $z^m$ 的系数可由有限和计算：$$[z^m]f(g(z))=[z^m]\sum_{n=0}^{m}f_n(g(z))^n.$$这是因为当 $n>m$ 时，级数 $(g(z))^n$ 的首项至少是 $z^n$ 次，因此不可能对 $z^m$ 的系数作出贡献。

**推论 3.18**：若 $f(z)\in\mathbb{C}[[z]]$ 且 $f(0)=0$，则有恒等式$$(1-f(z))^{-1}=\sum_{i=0}^{\infty}(f(z))^i.$$

*证明*：令 $G(z)=(1-z)^{-1}=\sum_{i=0}^{\infty}z^i$。由于 $f(0)=0$，复合 $G(f(z))$ 有良好定义。直接代入可得：$$G(f(z))=\sum_{i=0}^{\infty}(f(z))^i.$$

**命题 3.19（可逆性）**：形式幂级数 $f(z)=\sum a_nz^n$ 在 $\mathbb{C}[[z]]$ 中可逆，当且仅当其常数项非零，即 $f(0)=a_0\ne0$。

*证明*：

- **（$\Rightarrow$）** 设 $g(z)=\sum b_nz^n$ 是 $f(z)$ 的逆元，因此 $f(z)g(z)=1$。比较常数项，得 $[z^0](fg)=a_0b_0$。由于 $1$ 的常数项为 $1$，必有 $a_0b_0=1$，从而 $a_0\ne0$。
- **（$\Leftarrow$）** 假设 $a_0\ne0$。我们要构造逆元 $g(z)=\sum b_nz^n$，使得 $f(z)g(z)=1$。这要求乘积的系数满足：$$[z^k](fg)=\sum_{i=0}^{k}a_i b_{k-i}=\begin{cases}1,&k=0,\\0,&k>0.\end{cases}$$当 $k=0$ 时，$a_0b_0=1$，故定义 $b_0:=1/a_0$，这是合法的，因为 $a_0\ne0$。对于 $k\ge1$，要求 $\sum_{i=0}^{k}a_i b_{k-i}=0$。将其整理为关于 $b_k$ 的式子：$$a_0b_k+\sum_{i=1}^{k}a_i b_{k-i}=0\quad\Longrightarrow\quad b_k:=-\frac1{a_0}\sum_{i=1}^{k}a_i b_{k-i}.$$

  这个递推公式使得每个 $b_k$ 都能由已知的系数 $a_i$ 和先前求得的系数 $b_0,\ldots,b_{k-1}$ 确定。因此，逆级数 $g(z)$ 唯一确定且有良好定义。$\square$

**命题 3.20（形式幂级数环的性质）**：域上的形式幂级数环（例如 $\mathbb{C}[[z]]$）具有许多重要性质。它是：

- **微分环**，带有形式导数算子 $D\left(\sum a_nz^n\right)=\sum na_nz^{n-1}$。
- **整环**，即若 $f,g\ne0$，则 $fg\ne0$。
- **局部环**，其唯一极大理想为 $(z)$，也就是所有常数项为零的级数组成的集合。
- **诺特环**，若系数的基环是诺特环。
- **离散赋值环**，若系数的基环是域。
- 关于 $(z)$-进度量为**完备度量空间**。

**例 3.21（策略性化简的重要性）**：选择合适的方法可以大幅简化计算。考虑求 $f(g(z))$ 的级数，其中 $f(z)=(1-z)^{-1}$、$g(z)=2z-z^2$。

**方法 1：直接展开（繁琐的方法）**。由于 $g(0)=0$，复合有良好定义。直接展开：

$$
\begin{aligned}
f(g(z))&=\sum_{n=0}^{\infty}(g(z))^n=\sum_{n=0}^{\infty}(2z-z^2)^n=\sum_{n=0}^{\infty}z^n(2-z)^n\\
&=\sum_{n=0}^{\infty}z^n\sum_{k=0}^{n}\binom{n}{k}2^k(-z)^{n-k}\qquad\text{（由二项式定理）}\\
&=\sum_{n=0}^{\infty}\sum_{k=0}^{n}\binom{n}{k}2^k(-1)^{n-k}z^{2n-k}.
\end{aligned}
$$

这会得到一个复杂的双重求和。从这种形式提取某个特定次幂的系数既繁琐，又容易出错。

**方法 2：先作代数化简（简便的方法）**。不要立即展开，而是先化简 $f$ 中的表达式：

$$
\begin{aligned}
f(g(z))&=(1-g(z))^{-1}\\
&=(1-(2z-z^2))^{-1}\\
&=(1-2z+z^2)^{-1}\\
&=((1-z)^2)^{-1}=(1-z)^{-2}.
\end{aligned}
$$

我们已知 $(1-z)^{-1}$ 的级数，可以通过形式微分求出 $(1-z)^{-2}$ 的级数：

$$
\begin{aligned}
(1-z)^{-2}&=D\bigl((1-z)^{-1}\bigr)\\
&=D\left(\sum_{n=0}^{\infty}z^n\right)\\
&=\sum_{n=1}^{\infty}nz^{n-1}\\
&=\sum_{k=0}^{\infty}(k+1)z^k\qquad\text{（令 }k=n-1\text{ 重新编号）}.
\end{aligned}
$$

这种方法简单得多，得到清晰的最终答案 $\sum_{n=0}^{\infty}(n+1)z^n$。

回顾系数提取：$[z^n](\sum f_i z^i)=f_n$。

- **方法 I：求导**：

  $$
  \begin{aligned}
  f(z)&=f_0+f_1z+f_2z^2+\cdots\quad\Longrightarrow\quad f_0=f(0),\\
  Df(z)&=1f_1+2f_2z+\cdots\quad\Longrightarrow\quad f_1=(Df)(0),\\
  &\ \vdots\\
  f_n&=\frac1{n!}(D^nf)(0).
  \end{aligned}
  $$

- **方法 II：取留数**：$\operatorname{Res}f=[z^{-1}](f)$。有$$\operatorname{Res}(f)=0,\quad \operatorname{Res}(z^{-1}f)=f_0,\quad\ldots,\quad \operatorname{Res}(z^{-(n+1)}f)=f_n.$$

**定义 3.22**：以下三种基本形式幂级数很重要：

$$
\begin{aligned}
(1+z)^a&=\sum_{n=0}^{\infty}\binom{a}{n}z^n,\qquad a\in\mathbb{C},\\
e^z&=\sum_{n=0}^{\infty}\frac1{n!}z^n,\\
\ln(1+z)&=\sum_{n=1}^{\infty}\frac{(-1)^{n-1}}{n}z^n.
\end{aligned}
$$

**注 3.23**：考虑 $\alpha\notin\mathbb{Z}_{\ge0}$ 时的二项式级数 $(f+g)^\alpha$。在形式幂级数环 $\mathbb{C}[[z]]$ 中，必须谨慎选择正确的展开，才能保证结果有良好定义。具体来说，必须避免因分母而引入 $z$ 的分数次幂（例如 $z^{1/2}$）或负次幂（例如 $z^{-1}$）。

**例 3.24**：在 $\mathbb{C}[[z]]$ 中，考虑 $(2+z)^{1/2}$。

- 若将它展开为 $\sum_k\binom{1/2}{k}2^kz^{1/2-k}$，所得结果含有 $z^{1/2},z^{-1/2},\ldots$ 等项，涉及分数次幂和负次幂。因此，该展开在 $\mathbb{C}[[z]]$ 中没有定义。
- 相反，必须提取常数项，将它展开为 $\sum_k\binom{1/2}{k}z^k2^{1/2-k}$。所得级数只含 $z$ 的非负整数次幂，因此有良好定义。

**命题 3.25**：$\ln e^z=z$。

*证明*：

- **方法 1**：使用分析方法。
- **方法 2**：$\displaystyle \ln e^z=\sum_{n=0}^{\infty}\frac{(-1)^n}{n!}\left(\left(\sum_{i=0}^{\infty}\frac1{i!}z^i\right)-1\right)^n=\cdots$。（原文此处的系数为 $(-1)^n/n!$，与定义 3.22 的对数级数不符；这里按原式保留。）
- **方法 3**：$D\ln(e^z)=\frac{e^z}{e^z}=1$，因此 $\ln e^z=z+C$。由于 $\ln1=0=C$，故 $C=0$。$\square$

**定义 3.26（有理函数）**：设 $f(z)=(z-r_1)^{m_1}\cdots(z-r_n)^{m_n}\in\mathbb{C}[z]$、$g(z)\in\mathbb{C}[z]$。则 $\frac{g(z)}{f(z)}=\sum_{i,j,k}\frac{c_{i,j,k}z^k}{(z-r_i)^j}$。若允许 $j$ 取负值，则 $\frac{g(z)}{f(z)}=\sum_{i,j,k}\frac{c_{i,j,k}z^k}{(z-r_i)^j}=\sum_{i,j}\frac{c_{i,j}}{(z-r_i)^j}$。

**例 3.27**：考虑分子次数大于分母次数的有理函数：

$$
H(z)=\frac{z^3}{(z-1)(z-2)}.
$$

这里 $f(z)=(z-1)(z-2)$，其根为 $r_1=1,r_2=2$。

**步骤 1：多项式除法（处理 $j\le0$）**。由于 $\deg(z^3)\ge\deg(z^2-3z+2)$，作长除法：

$$
\frac{z^3}{z^2-3z+2}=z+3+\frac{7z-6}{(z-1)(z-2)}.
$$

其中 $z+3$ 是多项式部分。

**步骤 2：部分分式分解（处理 $j>0$）**。分解余项：

$$
\frac{7z-6}{(z-1)(z-2)}=\frac{A}{z-1}+\frac{B}{z-2}.
$$

求系数：

$$
\begin{aligned}
z=1\text{ 时：}\quad&A=\frac{7(1)-6}{1-2}=-1,\\
z=2\text{ 时：}\quad&B=\frac{7(2)-6}{2-1}=8.
\end{aligned}
$$

**步骤 3：最终结果及与定义的对应**。合并各部分：

$$
H(z)=\underbrace{z+3}_{\text{多项式部分}}-\frac1{z-1}+\frac8{z-2}.
$$

为使表达式恰好符合定义中的形式，可以在一个根（例如 $r_1=1$）附近展开多项式部分 $z+3$：

$$
z+3=(z-1)+4.
$$

因此，表达式变为

$$
H(z)=\underbrace{1\cdot(z-1)^1+4\cdot(z-1)^0}_{\substack{j\text{ 为负或零}\\(j=-1,\,j=0)}}+\underbrace{(-1)\cdot(z-1)^{-1}+8\cdot(z-2)^{-1}}_{j\text{ 为正 }(j=1)}.
$$

**定义 3.28（复数域上的一元递推）**：考虑递推关系 $f_{n+1}=\sum_{j=0}^{\infty}a_jf_{n-j}$，其中 $a_j\in\mathbb{C}$。可将 $f_n$ 看作 $[z^n]F(z)$，其中 $F(z)=\sum_{n=0}^{\infty}f_nz^n$。因此，$f_{n+1}=[z^n]z^{-1}(F(z)-f_0)$，且 $\sum_{j=0}^{\infty}a_jf_{n-j}=[z^n](\sum_{j=0}^{\infty}a_jz^j)F(z)$。于是有

$$
z^{-1}(F(z)-f_0)=\left(\sum_{j=0}^{\infty}a_jz^j\right)F(z)+\text{初始项}.
$$

因此可按如下形式求解 $F(z)$：

$$
F(z)=\frac{g(z)}{1-z\sum_{j=0}^{\infty}a_jz^j},
$$

其中某个 $g(z)\in\mathbb{C}[z]$。

**例 3.29（斐波那契数列）**：设 $f_0=0$、$f_1=1$、$f_{n+2}=f_{n+1}+f_n$。令 $F(z)=\sum_{n=0}^{\infty}f_nz^n$。有

$$
\sum_{n=0}^{\infty}f_{n+2}z^n=\sum_{n=0}^{\infty}f_{n+1}z^n+\sum_{n=0}^{\infty}f_nz^n.
$$

因此$$z^{-2}(F(z)-f_0-f_1z)=z^{-1}(F(z)-f_0)+F(z).$$解此方程，得到$$F(z)=\frac{z}{1-z-z^2}=\frac{z}{(z-r_1)(z-r_2)}=\frac{c_1}{z-r_1}+\frac{c_2}{z-r_2},$$其中 $r_1=\frac{-1+\sqrt5}{2}$、$r_2=\frac{-1-\sqrt5}{2}$、$c_1=-\frac{r_1}{r_1-r_2}$、$c_2=\frac{r_2}{r_1-r_2}$。因此 $F(z)=\sum_{n=0}^{\infty}\left(\frac{-c_1}{r_1^{n+1}}+\frac{-c_2}{r_2^{n+1}}\right)z^n$，从而 $f_n=\frac{-c_1}{r_1^{n+1}}+\frac{-c_2}{r_2^{n+1}}=\frac1{\sqrt5}\left(\left(\frac{1+\sqrt5}{2}\right)^n-\left(\frac{1-\sqrt5}{2}\right)^n\right)$。
