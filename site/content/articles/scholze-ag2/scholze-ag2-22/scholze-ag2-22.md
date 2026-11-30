---
title: "代数几何 II 22：相对充足线丛"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag2-22
category: mathematics/algebraic-geometry/scholze-ag2
order: 22
---

# 22. 相对充足线丛

我们需要证明一些陈述，以收束上次遗留的几个问题。这会导出下面关于充足线丛的推广定义。

**定义 22.1**：设 $f:X\to S$ 是概形的态射，$L$ 是 $X$ 上的线丛。若下列等价条件成立，则称 $L$ 是相对充足的：

1. 对 $S$ 中的每个开仿射集 $V=\operatorname{Spec}A\subseteq S$，限制线丛 $L|_{f^{-1}(V)}$ 是充足的；
2. 存在由 $S$ 的开仿射集 $V=\operatorname{Spec}A\subseteq S$ 构成的覆盖，使得限制线丛 $L|_{f^{-1}(V)}$ 是充足的。

这些定义的等价性如今是标准做法，但并非立即显然。

*证明*：条件 1 蕴含条件 2 是显然的。对另一个方向，注意陈述是局部的，因此令 $S=\operatorname{Spec}A$ 为仿射概形。于是 $f:X\to S$ 局部地拟紧且分离，从而 $X$ 拟紧且分离。令 $Z\subseteq X$ 是闭子集，取 $x\in U=X\setminus Z$。我们希望找到某个 $n\ge1$ 和 $s\in L^{\otimes n}(X)$，使得 $s$ 在 $Z$ 上为零而在 $x$ 处非零。

令 $y\in S$ 是 $x$ 在 $f$ 下的像。对某个 $i$，有 $y\in V_i$；不妨设
$$
V_i=\operatorname{Spec}A[f_i^{-1}]，
$$
因为这类开仿射集构成 $\operatorname{Spec}A$ 的拓扑基。由 $L$ 在 $f^{-1}(V_i)$ 上充足，存在某个
$$
s'\in L^{\otimes n}(f^{-1}(V_i))
$$
，使得 $s'$ 在 $Z\cap f^{-1}(V_i)$ 上为零且在 $x$ 处非零。由命题 14.3 的证明，因 $f$ 拟紧拟分离，有
$$
L^{\otimes n}(f^{-1}(V_i))=L^{\otimes n}(X)[f_i^{-1}]，
$$
因此 $s'=s/f_i^n$，其中 $s\in L^{\otimes n}(X)$。于是 $sf_i\in L^{\otimes n}(X)$ 在
$$
(Z\cap f^{-1}(V_i))\cup f^{-1}(V(f_i))\supseteq Z
$$
上为零，并且 $sf_i$ 在 $x$ 处非零。 $\square$

下面的命题正式完成了上次的证明。

**定理 22.2**：设 $f:X\to Y$ 是概形的紧合态射，$L$ 是 $X$ 上的线丛，$y\in Y$ 是一点，纤维为
$$
X_y=X\times_Y\operatorname{Spec}k(y)，
$$
并令 $L_y$ 是 $L$ 在 $X_y$ 上的拉回。如果 $L_y$ 是充足线丛，则存在 $y$ 的开邻域
$$
y\in V\subseteq Y
$$
，使得 $L|_{f^{-1}(V)}$ 是相对充足的。特别地，如果对所有 $y\in Y$，$L_y$ 都充足，则 $L$ 相对充足。

*证明*：先作几步化归。不妨设 $Y=\operatorname{Spec}A$，并使用通常的诺特逼近，将 $A$ 假设为诺特环。接下来希望化归到 $A$ 为局部环且 $y$ 是 $\operatorname{Spec}A$ 的闭点。令
$$
Y'=\operatorname{Spec}A_{\mathfrak p}
$$
，其中 $\mathfrak p$ 对应于 $y$。若在这个情形知道结论，就得到 $L$ 到 $X\times_YY'$ 的拉回是充足的，于是结论成立。

因此存在某个充分大的 $n$，以及截面
$$
s_0,\ldots,s_r\in\Gamma(X\times_YY',L^{\otimes n})，
$$
它们定义一个闭浸入
$$
i:X\times_YY'\hookrightarrow\mathbb P_{Y'}^r。
$$
由平坦底变换（定理 15.7），
$$
\Gamma(X\times_YY',L^{\otimes n})=\Gamma(X,L^{\otimes n})\otimes_AA_{\mathfrak p}。
$$
因此可以找到包含 $y$ 的主开集
$$
D(f)=V\subseteq Y
$$
，以及截面
$$
t_0,\ldots,t_r\in\Gamma(X\times_YV,L^{\otimes n})，
$$
它们分别映到 $s_i$。于是
$$
D(t_0)\cup\cdots\cup D(t_r)\subseteq X
$$
是一个包含 $X_y$ 的开集。因此其补集是闭的，并且由于 $f$ 是紧合的，这个补集在 $Y$ 中的像仍是闭集，且不包含 $y$。必要时再缩小 $V$，可以假设
$$
X=D(t_0)\cup\cdots\cup D(t_r)。
$$

现在用 $V$ 替换 $Y$，用 $X\times_YV$ 替换 $X$。截面 $t_0,\ldots,t_r$ 给出映射
$$
j:X\longrightarrow\mathbb P_Y^r，
$$
并且 $i=j\times_YY'$。还需证明，再次将 $Y$ 换成 $y$ 的某个开邻域后，$j$ 是闭浸入。为此，需要证明
$$
\mathcal O_{\mathbb P_Y^r}\longrightarrow j_*\mathcal O_X
$$
是满射，并且 $|j|$ 是拓扑空间中的闭浸入。

先证明前者。由于 $j$ 是紧合的，$j_*\mathcal O_X$ 是相干层，因此上述映射的核 $F$ 是相干层。于是 $\operatorname{Supp}F$ 是闭集；但已知
$$
\operatorname{Supp}F\cap X_y=\varnothing，
$$
所以 $y\notin f(\operatorname{Supp}F)$，而这个像在 $Y$ 中是闭的。将 $Y$ 换成 $Y\setminus f(\operatorname{Supp}F)$ 后，得到 $F=0$，因而映射满射。

我们知道 $|j|$ 是闭映射，所以只需证明 $j$ 是单射。假设 $x_1\ne x_2\in X$ 被映到 $\mathbb P_Y^r$ 中的同一点 $z$。考虑图
```tikz {embedFontCss=true}
\begin{tikzcd}
X \arrow[r,"\Delta_j"] \arrow[dr,"j"'] & X\times_{\mathbb P_Y^r}X \arrow[d] \\
& \mathbb P_Y^r
\end{tikzcd}
```
由于 $j$ 分离，$\Delta_j$ 是闭浸入；并且概形论乘积的底层拓扑空间映到拓扑空间乘积
$$
|X|\times_{|\mathbb P_Y^r|}|X|
$$
上。于是存在 $x_0\in|X\times_{\mathbb P_Y^r}X|$ 映到 $(x_1,x_2)$，且 $x_0$ 不在 $\Delta_j$ 的像中。因此只需证明，经过底变换到 $y$ 的某个开邻域后，$\Delta_j$ 是同构。

为此需要考察映射
$$
\mathcal O_{X\times_{\mathbb P_Y^r}X}\longrightarrow(\Delta_j)_*\mathcal O_X。
$$
它已经是满射；其核是一个不支集于纤维 $X_y$ 的相干层。因此使用证明某个余核为零时的同一论证，这个核也为零。

这段较长的化归说明我们可以假设 $A$ 是诺特局部环。于是得到如下陈述：设 $f:X\to\operatorname{Spec}A$ 是紧合态射，$A$ 是诺特局部环，$y\in Y$ 是唯一闭点，$L$ 是 $X$ 上的线丛。如果 $L_y$ 充足，则 $L$ 充足。

根据命题 15.4，这等价于：对 $X$ 上每个相干层 $F$，存在某个 $n_0\ge1$，使得对所有 $n\ge n_0$ 及 $i\ge1$，有
$$
H^i(X,F\otimes L^{\otimes n})=0。
$$
由上同调有限性定理的轻微推广，这个上同调群是有限生成的 $A$-模。因此只需证明
$$
H^i(X,F\otimes L^{\otimes n})^\wedge_y=0，
$$
因为这就是在忠实平坦底变换 $A\to\widehat A$ 下的上同调。于是还可以假设 $A$ 完备。由形式函数定理的仿射版本（定理 20.5），有
$$
H^i(X,F\otimes L^{\otimes n})=\varprojlim_rH^i(X_r,F\otimes L^{\otimes n}|_{X_r})，
$$
其中
$$
X_r=X\times_{\operatorname{Spec}A}\operatorname{Spec}(A/\mathfrak m^r)，
$$
并且 $\mathfrak m$ 是 $Y=\operatorname{Spec}A$ 中闭点 $y$ 对应的极大理想。

因此只需证明：若 $L_y$ 充足，则存在某个 $n_0\ge1$，使得对所有 $n\ge n_0$、$i\ge1$ 和 $r\ge1$，有
$$
H^i(X_r,F\otimes L^{\otimes n}|_{X_r})=0。
$$

这里需要一个技巧，因为直接进行会使 $n_0$ 依赖于 $r$，这不能帮助我们计算上面的逆极限。我们需要考察伴随分次，并将底变换到 $\operatorname{gr}A$。令
$$
\operatorname{gr}A=\bigoplus_{r\ge0}\operatorname{gr}_rA，\qquad \operatorname{gr}_rA=\mathfrak m^r/\mathfrak m^{r+1}。
$$
称其为 $A$ 的伴随分次。$\operatorname{gr}A$ 是一个 $k$-代数，其中 $k=A/\mathfrak m$；它由
$$
\operatorname{gr}_1A=\mathfrak m/\mathfrak m^2
$$
生成，而后者是有限维 $k$-向量空间。因此 $\operatorname{gr}A$ 是有限生成的 $k$-代数。

类似地，令
$$
\operatorname{gr}F=\bigoplus_{r\ge0}\mathfrak m^rF/\mathfrak m^{r+1}F。
$$
这是 $X_1=X\times_Y\operatorname{Spec}k=X_y$ 上的 $\operatorname{gr}A$-模层。作为 $\mathcal O_{X_1}\otimes_k\operatorname{gr}A$-模，它是有限生成的，因为它由 $F/\mathfrak mF$ 生成。因此 $\operatorname{gr}F$ 对应于
$$
X_1\times_{\operatorname{Spec}k}\operatorname{Spec}(\operatorname{gr}A)
$$
上的一个相干层 $F'$。

注意映射
$$
f':X_1\times_{\operatorname{Spec}k}\operatorname{Spec}(\operatorname{gr}A)\longrightarrow\operatorname{Spec}(\operatorname{gr}A)，
$$
以及
$$
g:X_1\times_{\operatorname{Spec}k}\operatorname{Spec}(\operatorname{gr}A)\longrightarrow X
$$
都是紧合态射。因此 $g^*L$ 是充足线丛，因为它是 $L_y$ 的拉回。由上同调判别法，存在某个 $n_0\ge1$，使得对所有 $n\ge n_0$ 及 $i\ge1$，有
$$
\begin{aligned}
H^i\bigl(X_1\times_{\operatorname{Spec}k}\operatorname{Spec}(\operatorname{gr}A),F'\otimes L^{\otimes n}\bigr)
&=H^i(X_1,\operatorname{gr}F\otimes L^{\otimes n})\\
&=\bigoplus_{r\ge0}H^i(X_1,\mathfrak m^rF/\mathfrak m^{r+1}F\otimes L^{\otimes n})=0。
\end{aligned}
$$
这里省略了上述层的限制记号。换言之，对所有 $r\ge0$，
$$
H^i(X_1,\mathfrak m^rF/\mathfrak m^{r+1}F\otimes L^{\otimes n})=0。
$$

另一方面，有等式
$$
H^i(X_r,F\otimes L^{\otimes n})=H^i(X_r,F/\mathfrak m^rF\otimes L^{\otimes n})=H^i(X,F/\mathfrak m^rF\otimes L^{\otimes n})。
$$
考察短正合列
$$
0\longrightarrow\mathfrak m^rF/\mathfrak m^{r+1}F\otimes L^{\otimes n}\longrightarrow F/\mathfrak m^{r+1}F\otimes L^{\otimes n}\longrightarrow F/\mathfrak m^rF\otimes L^{\otimes n}\longrightarrow0。
$$
对 $r$ 作归纳，得到对所有 $n\ge n_0$、$i\ge1$ 和 $r\ge1$，有
$$
H^i(X,F/\mathfrak m^rF\otimes L^{\otimes n})=0。
$$
这就完成了证明。 $\square$

回忆底变换课程中的设置：$f:X\to Y=\operatorname{Spec}A$ 是紧合态射，概形都是诺特的，$F$ 是 $X$ 上在 $Y$ 上平坦的相干层。我们知道 $R\Gamma(X,F)$ 由 $A$-模的完美复形计算：
$$
\cdots\longrightarrow0\longrightarrow M^0\longrightarrow\cdots\longrightarrow M^d\longrightarrow0\longrightarrow\cdots，
$$
其中 $d=\dim f$，每个 $M^i$ 都是有限生成投射 $A$-模。对任意 $A\to A'$，$R\Gamma(X\times_{\operatorname{Spec}A}\operatorname{Spec}A',F)$ 由
$$
M^\bullet\otimes_AA'
$$
计算。这就是定理 17.3 及其周边结果的内容。

现在陈述并证明第 17 讲的推论 17.6。

**推论 22.3**：在上述假设下，对所有 $i\ge0$，函数
$$
Y\longrightarrow\mathbb Z_{\ge0},\qquad y\longmapsto\dim_{k(y)}H^i(X_y,F_y)，
$$
其中 $F_y=F|_{X_y}$，是上半连续的。也就是说，对每个 $r\in\mathbb Z$，集合
$$
\{y\in Y\mid\dim_{k(y)}H^i(X_y,F_y)\le r\}
$$
是开集。

其思想是：这个维数在某种意义下局部常值，但在点特殊化时可能向上跳跃。

*证明*：先回忆一些交换代数，再将一般情形化归到这个情形。若 $N$ 是有限生成 $A$-模，则
$$
y\longmapsto\dim_{k(y)}(N\otimes_Ak(y))
$$
是上半连续的。具体地，如果 $x'_1,\ldots,x'_r$ 自由生成 $N\otimes_Ak(y)$，则在 $y$ 的某个邻域中，它们都可以提升为 $x_1,\ldots,x_r\in N$。令 $N'$ 为由这些元素定义的映射
$$
A^r\longrightarrow N
$$
的余核。它也是有限生成的 $A$-模，并且
$$
N'\otimes_Ak(y)=0。
$$
由 Nakayama 引理，$N'\otimes_AA_y=0$，所以 $N'$ 在 $y$ 的某个邻域上为零。因此 $A^r\to N$ 在 $y$ 附近满射；于是对该邻域中的 $y'$，映射
$$
k(y')^r\longrightarrow N\otimes_Ak(y')
$$
满射，从而
$$
\dim_{k(y')}(N\otimes_Ak(y'))\le r。
$$

回到一般情形，取定理 17.3 给出的完美复形，并记微分 $d^{i-1}:M^{i-1}\to M^i$ 的余核为 $W^i$。于是
$$
W^i=M^i/B^i\supseteq Z^i/B^i=H^i=H^i(X,F)。
$$
直接观察得到正合列
$$
0\longrightarrow H^i\longrightarrow W^i\xrightarrow{d^i}M^{i+1}\longrightarrow W^{i+1}\longrightarrow0。
$$
对任意 $A\to A'$，有
$$
(W^i)'=\operatorname{coker}(d^{i-1}\otimes_AA':M^{i-1}\otimes_AA'\to M^i\otimes_AA')=W^i\otimes_AA'。
$$
因此上述正合列变为
$$
0\longrightarrow H^i(M^\bullet\otimes_AA')\longrightarrow W^i\otimes_AA'\longrightarrow M^{i+1}\otimes_AA'\longrightarrow W^{i+1}\otimes_AA'\longrightarrow0。
$$
特别地，令 $A'=k(y)$，其中 $y\in Y=\operatorname{Spec}A$，得到
$$
\dim_{k(y)}H^i(M^\bullet\otimes_Ak(y))
=\dim_{k(y)}(W^i\otimes_Ak(y))
+\dim_{k(y)}(W^{i+1}\otimes_Ak(y))
-\dim_{k(y)}(M^{i+1}\otimes_Ak(y))。\tag{22.4}
$$
等式右边的前两项由上面的交换代数观察是上半连续的，最后一项显然局部常值。因此左边是上半连续的。 $\square$

**推论 22.5**：在推论 22.3 的相同假设下，进一步假设 $A$ 是整环。如果函数
$$
y\longmapsto\dim_{k(y)}H^i(X_y,F_y)
$$
是局部常值的，则 $H^i(X,F)$ 是有限生成投射 $A$-模，并且对所有 $y\in Y$，映射
$$
H^i(X,F)\otimes_Ak(y)\longrightarrow H^i(X_y,F_y)
$$
是同构。

*证明*：仍先从交换代数事实开始，再借助定理 17.3 应用于一般情形。若 $A$ 是诺特整环，$N$ 是有限生成 $A$-模，并且函数
$$
y\longmapsto\dim_{k(y)}(N\otimes_Ak(y))
$$
是常数，则 $N$ 是有限生成投射 $A$-模，等价地，是有限秩局部自由 $A$-模。

为证明这一点，取某个 $y\in Y$，以及 $x_1,\ldots,x_r\in N$，使得它们在 $N\otimes_Ak(y)$ 中的像 $x'_1,\ldots,x'_r$ 构成一组基。进一步局部化后，映射
$$
A^r\longrightarrow N
$$
是满射。因此有短正合列
$$
0\longrightarrow N'\longrightarrow A^r\longrightarrow N\longrightarrow0。
$$
如果 $N'\ne0$，则有交换图
```tikz {embedFontCss=true}
\begin{tikzcd}
N' \arrow[r,hook] \arrow[d,hook] & A^r \arrow[d,hook] \\
N'\otimes_AK \arrow[r,hook] & K^r
\end{tikzcd}
```
其中 $K=\operatorname{Frac}(A)$，带钩的箭头都是单射，因为 $A$ 是整环。于是 $N'\otimes_AK\ne0$；又因为 $K$ 在 $A$ 上平坦，得到短正合列
$$
0\longrightarrow N'\otimes_AK\longrightarrow K^r\longrightarrow N\otimes_AK\longrightarrow0。
$$
比较这些 $K$-向量空间的维数，得到 $N'\otimes_AK=0$，矛盾。因此 $N'=0$，$N\simeq A^r$。

一般情形中，使用等式 (22.4) 以及题设中的局部常值性，得到函数
$$
y\longmapsto\dim_{k(y)}(W^i\otimes_Ak(y))，
\qquad
y\longmapsto\dim_{k(y)}(W^{i+1}\otimes_Ak(y))
$$
都是常数。上面的交换代数命题说明 $W^i$ 和 $W^{i+1}$ 都是有限生成投射 $A$-模，因此有正合列
$$
0\longrightarrow H^i\longrightarrow W^i\longrightarrow M^{i+1}\longrightarrow W^{i+1}\longrightarrow0。
$$
由于 $W^{i+1}$、$M^{i+1}$ 和 $W^i$ 都是有限生成投射 $A$-模，可以推出 $H^i$ 是有限生成投射 $A$-模。

最后，张量上述正合列与 $k(y)$，仍然正合，从而
$$
H^i(M^\bullet)\otimes_Ak(y)=H^i(M^\bullet\otimes_Ak(y))。
$$
结合定理 17.3 的底变换识别，即得
$$
H^i(X,F)\otimes_Ak(y)\simeq H^i(X_y,F_y)。
$$
