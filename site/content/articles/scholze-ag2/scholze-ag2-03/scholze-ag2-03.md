---
title: "代数几何 II 3：忠实平坦下降"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag2-03
category: mathematics/algebraic-geometry/scholze-ag2
order: 3
---

# 3. 忠实平坦下降（2017-04-27）

本讲将证明上次看到的定理 2.18。

**注 3.1（几何解释）**：设
$$
f:Y=\operatorname{Spec}B\longrightarrow\operatorname{Spec}A=X
$$
是忠实平坦态射，$M$ 是 $X$ 上的拟凝聚层。令 $N=f^*M$，则 $N$ 是 $Y$ 上的拟凝聚层。注意，我们有同构
$$
\alpha:p_1^*N\xrightarrow{\sim}p_2^*N，
$$
其中 $p_i:Y\times_XY\to Y$ 是两个典范投影。事实上，考虑通常的图表
```tikz {embedFontCss=true}
\begin{tikzcd}
Y\times_XY \arrow[r,"p_2"] \arrow[d,"p_1"'] & Y \arrow[d,"f"] \\
Y \arrow[r,"f"'] & X
\end{tikzcd}
```
立即得到
$$
p_1^*N=p_1^*f^*M=(f\circ p_1)^*M
=(f\circ p_2)^*M=p_2^*f^*M=p_2^*N。
$$
此外，这个同构 $\alpha$ 在 $Y\times_XY\times_XY$ 上满足余循环条件。实际上，这两个条件刻画了 $N$ 来自 $X$ 上的拟凝聚模：给定 $Y$ 上的拟凝聚层 $N$，它是 $X$ 上某个拟凝聚层的拉回，当且仅当存在上述满足余循环条件的同构 $\alpha$。这称为下降，因为我们希望从 $Y$ 的覆盖下降到 $X$。利用定理 2.18，我们可以下降模；类似地，也可以下降概形、态射以及各种性质（例如命题 2.8 中平坦性的下降）。

为了证明定理 2.18，回忆注 2.19：函子 $F$ 有一个右伴随 $G$，它把 $(N,\alpha)$ 送到
$$
(N,\alpha)\longmapsto
\operatorname{Eq}\left(N\rightrightarrows B\otimes_A N\right)。
$$
在几何语言中，使用注 3.1 的记号，这个等化子可以简单写成
$$
\{s\in H^0(Y,N)=N\mid
p_1^*(s)=p_2^*(s)\in H^0(Y\times_XY,p_1^*N)
\xrightarrow[\alpha]{\sim}H^0(Y\times_XY,p_2^*N)\}。
$$
注意，$G$ 的定义并不使用余循环条件。由于定理 2.18 中的两个范畴之间有伴随关系，我们只需证明单位和余单位都是同构。我们将看到，证明单位是同构并不使用余循环条件。这里先提醒：余循环条件在证明余单位为同构时出现的方式可能比较微妙。

**命题 3.2**：设 $\varphi:A\to B$ 是忠实平坦映射，则序列
$$
0\longrightarrow A\longrightarrow B\longrightarrow B\otimes_A B
$$
是正合的，其中最后一个映射将 $b$ 送到
$$
b\longmapsto b\otimes1-1\otimes b。
$$

*证明*：先假设 $\varphi:A\to B$ 有一个截面，即存在环映射 $\sigma:B\to A$，满足
$$
\sigma\circ\varphi=\operatorname{id}_A。
$$
显然，$\varphi$ 必须是单射。若 $b\in B$ 满足
$$
b\otimes1=1\otimes b\in B\otimes_A B，
$$
则映射
$$
\sigma\otimes_A\operatorname{id}_B:B\otimes_A B\longrightarrow B
$$
把 $b\otimes1$ 送到 $\sigma(b)$，把 $1\otimes b$ 送到 $b$。因此 $b=\sigma(b)\in A$，从而 $b\in A$。注意，这种情形甚至不需要忠实平坦性。

一般情形下，回忆平坦下降（命题 2.8）说明，可以在施加函子 $-\otimes_A B$ 后检验上述序列的正合性。令
$$
A'=B,\qquad B'=B\otimes_A B，
$$
则序列变为
$$
0\longrightarrow A'\longrightarrow B'\longrightarrow B'\otimes_{A'}B'，
$$
其中最后一个映射仍然是
$$
b'\longmapsto b'\otimes1-1\otimes b'。
$$
但在这种情形下，$\varphi:A'=B\to B'=B\otimes_A B$ 有一个平凡截面
$$
m:B'=B\otimes_A B\longrightarrow B=A'，
$$
它就是 $B$ 作为 $A$-代数的乘法映射。因此结论成立。通常把 $\sigma$ 称为 $\varphi$ 的 retraction；但在概形的谱上，由 $\sigma$ 诱导的映射确实是一个 section。$\square$

下面的结果不是命题 3.2 的推论，而是其证明的推论。

**推论 3.3**：设 $A,B,\varphi$ 如上。对任意 $A$-模 $M$，自然映射
$$
M\longrightarrow F G(M)
=\operatorname{Eq}\left(B\otimes_A M\rightrightarrows B\otimes_A B\otimes_A M\right)
$$
是同构。等价地，序列
$$
0\longrightarrow M\longrightarrow M\otimes_A B
\longrightarrow M\otimes_A B\otimes_A B
$$
是正合的，其中两个映射分别为
$$
m\longmapsto m\otimes1，
$$
以及
$$
m\otimes b\longmapsto m\otimes b\otimes1-m\otimes1\otimes b。
$$

*证明*：直觉上可以把命题 3.2 与 $M$ 张量，但张量积不是左正合的，因此不能直接这样做。我们采用上一个证明中的类似论证。只需在再与 $B$ 张量后证明结论，所以可以再次假设 $\varphi:A\to B$ 有截面 $\sigma$。

此时映射
$$
M\longrightarrow M\otimes_A B
$$
有截面，因而是单射。为了证明中间处的正合性，取
$$
\sum_i m_i\otimes b_i\in M\otimes_A B
$$
满足
$$
\sum_i m_i\otimes b_i\otimes1
=\sum_i m_i\otimes1\otimes b_i
\in M\otimes_A B\otimes_A B。
$$
映射
$$
\operatorname{id}_M\otimes_A\sigma\otimes_A\operatorname{id}_B:
M\otimes_A B\otimes_A B
\longrightarrow M\otimes_A A\otimes_A B=M\otimes_A B
$$
把左侧的和送到 $\sum_i m_i\otimes\sigma(b_i)$，把右侧的和送到 $\sum_i m_i\otimes b_i$。因此
$$
\sum_i m_i\otimes b_i
=\sum_i m_i\otimes\sigma(b_i)
=\sum_i m_i\sigma(b_i)\otimes1\in M。
$$
这就证明了单位情形。现在继续证明余单位是同构。

设 $N$ 是一个 $B$-模，并给定同构
$$
\alpha:N\otimes_A B\xrightarrow{\sim}B\otimes_A N。
$$

**命题 3.4**：若 $(N,\alpha)$ 满足余循环条件，则映射
$$
\begin{aligned}
\psi:N
&=(N\otimes_B B\otimes_A B)\otimes_{B\otimes_A B}B\\
&=(N\otimes_A B)\otimes_{B\otimes_A B}B
\xrightarrow{\ \alpha\otimes_{B\otimes_A B}\operatorname{id}_B\ }
(B\otimes_A N)\otimes_{B\otimes_A B}B\\
&=N
\end{aligned}
$$
是恒等映射。

**注 3.5（几何解释）**：回忆注 3.1 的设置。我们有
$$
\alpha:p_1^*N\xrightarrow{\sim}p_2^*N。
$$
于是，映射 $\psi$ 可以转化为映射
$$
\Delta_f^*(\alpha):
\Delta_f^*p_1^*N\xrightarrow{\sim}\Delta_f^*p_2^*N，
$$
其中 $\Delta_f$ 是由以下交换图表定义的对角映射：
```tikz {embedFontCss=true}
\begin{tikzcd}
Y \arrow[rr,bend left=25,"\operatorname{id}_Y"]
\arrow[dd,"\operatorname{id}_Y"']
\arrow[dr,"\Delta_f"'] &&
Y \arrow[dd,"f"] \\
& Y\times_XY \arrow[ur,"p_2"'] \arrow[dl,"p_1"] & \\
Y \arrow[rr,"f"'] && X
\end{tikzcd}
```
注意
$$
\Delta_f^*p_1^*N=N=\Delta_f^*p_2^*N，
$$
因此上面的命题就是说
$$
\Delta_f^*(\alpha)=\operatorname{id}_N。
$$

*证明*：注意 $\psi$ 是 $N$ 的自同构。因此只需证明
$$
\psi\circ\psi=\psi。
$$
这正是使用余循环条件的地方。取 $n\in N$，对某些 $b_i\in B$、$x_i\in N$ 写成
$$
\alpha(n\otimes1)=\sum_i b_i\otimes x_i。
$$
根据定义，
$$
\psi(n)=\sum_i b_ix_i\in N。
$$
再对某些 $b_{ij}\in B$、$y_{ij}\in N$ 写成
$$
\alpha(x_i\otimes1)=\sum_j b_{ij}\otimes y_{ij}。
$$
将余循环条件应用于 $n\otimes1\otimes1$，得到
$$
\sum_{i,j}b_i\otimes b_{ij}\otimes y_{ij}
=\sum_i b_i\otimes1\otimes x_i
\in B\otimes_A B\otimes_A N。
$$
在 $N$ 上两次使用 $B$-模作用，得到
$$
\sum_{i,j}b_ib_{ij}y_{ij}=\sum_i b_ix_i\in N。
$$
于是
$$
\psi(\psi(n))
=\sum_i b_i\psi(x_i)
=\sum_{i,j}b_ib_{ij}y_{ij}
=\sum_i b_ix_i
=\psi(n)。
$$
命题得证。$\square$

现在可以证明余单位的结果。

**命题 3.6**：设 $(N,\alpha)$ 是如上满足余循环条件的一对数据，并令
$$
M=\operatorname{Eq}\left(N\rightrightarrows B\otimes_A N\right)。
$$
则自然映射
$$
M\otimes_A B\longrightarrow N
$$
是同构。换言之，
$$
F G(N,\alpha)\cong(N,\alpha)，
$$
因为这些 $\alpha$ 自动相容。

*证明*：只需在再与 $B$ 张量后检验。由于等化子与 $-\otimes_A B$ 交换（这是 $\varphi$ 平坦性的结果），可以假设 $\varphi$ 有截面
$$
\sigma:B\to A。
$$

先证单射。设 $m_i\in M$、$b_i\in B$，并且 $\sum_i m_i\otimes b_i$ 属于映射 $M\otimes_A B\to N$ 的核，即
$$
\sum_i b_im_i=0。
$$
回忆对每个 $m_i$ 都有
$$
\alpha(m_i\otimes1)=1\otimes m_i。
$$
因此
$$
0=\alpha\left(\sum_i b_im_i\otimes1\right)
=\sum_i b_i\otimes m_i\in B\otimes_A M，
$$
通过交换张量因子的规范同构 $M\otimes_A B\cong B\otimes_A M$，这说明 $\sum_i m_i\otimes b_i=0$。

再证满射。取 $n\in N$，写成
$$
\alpha(n\otimes1)=\sum_i b_i\otimes x_i\in B\otimes_A N。
$$
由于 $\psi(n)=n$，有
$$
n=\sum_i b_ix_i。
$$
像之前一样，写成
$$
\alpha(x_i\otimes1)=\sum_j b_{ij}\otimes y_{ij}。
$$
由余循环条件得到
$$
\sum_{i,j}b_i\otimes b_{ij}\otimes y_{ij}
=\sum_i b_i\otimes1\otimes x_i
\in B\otimes_A B\otimes_A N。
$$
对这个等式应用 $\sigma\otimes_A\operatorname{id}_B\otimes_A\operatorname{id}_N$，并利用 $\alpha$ 的线性性，得到
$$
\begin{aligned}
\alpha\left(\sum_i\sigma(b_i)x_i\otimes1\right)
&=\sum_i\sigma(b_i)\alpha(x_i\otimes1)\\
&=\sum_i\sigma(b_i)\left(\sum_jb_{ij}\otimes y_{ij}\right)\\
&=\sum_i\sigma(b_i)\otimes x_i
=1\otimes\left(\sum_i\sigma(b_i)x_i\right)。
\end{aligned}
$$
这说明
$$
\sum_i\sigma(b_i)x_i\in M\subset N，
$$
因为 $\sigma(b_i)\in A$。

现在沿着映射
$$
B\otimes_A B\otimes_A N
\xrightarrow{\operatorname{id}_B\otimes_A\sigma\otimes_A\operatorname{id}_N}
B\otimes_A N
\xrightarrow{\operatorname{act}}N
$$
作特化，并考虑表达式
$$
\sum_i b_i\left(\sum_j\sigma(b_{ij})y_{ij}\right)。\tag{3.7}
$$
对每个 $x_i$ 应用前面的论证可知，(3.7) 中括号内的项属于 $M$。又因为
$$
\sum_{i,j}b_i\otimes b_{ij}\otimes y_{ij}
=\sum_i b_i\otimes1\otimes x_i，
$$
所以表达式 (3.7) 就等于
$$
\sum_i b_ix_i=n。
$$
这说明 $M$ 作为 $B$-模生成 $N$，从而满射性得到。命题得证。$\square$

这立即推出定理 2.18。

*定理 2.18 的证明*：由注 2.19、推论 3.3 和命题 3.6 立即得到。$\square$

**注 3.8**：上述结果可以由 Barr–Beck 单子性定理推广到范畴背景中；在代数中还可以进一步推广。给定环映射 $\varphi:A\to B$，我们可以问定理 2.18 中的函子 $F$ 何时是全忠实的或本质满的。对于全忠实性（事实上甚至对于忠实性），有一个显然的必要条件：

对任意 $A$-模 $M$，映射
$$
M\cong\operatorname{Hom}_A(A,M)
\longrightarrow\operatorname{Hom}_B(B,B\otimes_A M)
\cong B\otimes_A M
$$
必须是单射。等价地，对所有理想 $I\subset A$，必须有单射
$$
A/I\hookrightarrow B/IB。
$$
这个关于 $\varphi$ 的条件有时称为**普遍单射性**。事实证明，它也是充分条件。原文在这里加了一个小星号，提醒读者这一步并不百分之百显然。

**定理 3.9**：如果 $\varphi$ 是普遍单射的，则 $F$ 是范畴等价。

例如，当 $\varphi:A\to B$ 作为 $A$-模映射有分裂时，这个条件成立。此外还有一个 Hochster 于 1973 年提出的相关猜想。

**猜想 3.10（直和因子猜想）**：如果 $A$ 是正则环，$\varphi:A\to B$ 是有限单射，则它作为 $A$-模映射分裂。

这个猜想于 2016 年由 Yves André 证明。

**注 3.11**：如果 $\mathbb Q\subseteq A$，那么很容易得到这个定理，因为此时有迹映射
$$
\operatorname{tr}:B\to A，
$$
并且 $\varphi$ 与 $\operatorname{tr}$ 的复合就是 $B/A$ 的次数，即某个 $d\in A^\times$。在这种情形下，$d^{-1}\operatorname{tr}$ 就是一个分裂。如果 $\mathbb F_p\subseteq A$，则这个猜想在 Hochster 于 1973 年提出猜想后不久就被证明，但这需要 Hochster 发展出的大量理论。在混合特征情形，直到 André 之前几乎没有进展。
