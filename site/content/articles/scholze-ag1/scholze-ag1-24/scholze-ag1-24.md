---
title: "代数几何 I 24：紧合正规曲线与域扩张"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag1-24
category: mathematics/algebraic-geometry/scholze-ag1
order: 24
---

# 24. 紧合正规曲线与域扩张（2017-01-24）

令 $k$ 是一个域，我们希望证明：

**定理 24.1**：$k$ 上的紧合正规曲线范畴（态射取支配态射）与超越次数为 $1$ 的有限生成域扩张 $K$ 范畴等价。左侧到右侧的函子把曲线 $C$ 送到其函数域 $K(C)$。

下面的简短命题说明，只考虑支配映射并不会造成太大限制。

**命题 24.2**：给定曲线之间的映射 $f:C_1\to C_2$，则 $f$ 要么是支配的，要么存在某个 $x\in C_2$，使得 $f$ 经过

$$
\operatorname{Spec}k(x)\subseteq C_2
$$

分解。

*证明*：假设 $f$ 不是支配的，于是 $\eta_2$ 不在 $f$ 的像中。因此 $f$ 的像包含于

$$
C_2\setminus\{\eta_2\}。
$$

由引理 24.3，$f$ 的像是一个维数为 $0$ 的拟紧子概形，所以只是一个离散点集。然而 $C_1$ 是连通的，因为曲线不可约；因此 $f$ 的像只是 $C_2$ 中的一个点 $x$。令

$$
Z=\operatorname{Spec}k(x)\subseteq C_2
$$

为相应的约化闭子概形，则 $C_1$ 是约化的，并且 $f:C_1\to C_2$ 在拓扑空间层面经过 $\{x\}\subseteq C_2$ 分解。由引理 24.4，$f$ 也在概形层面经过 $Z$ 分解。

**引理 24.3**：设 $f:Y\to X$ 是概形的拟紧映射，其中 $X$ 是不可约的，并且 $\eta\notin\operatorname{im}(f)$，其中 $\eta$ 是 $X$ 的泛点。则存在 $X$ 的一个稠密开子集 $U$，使

$$
\operatorname{im}(f)\cap U=\varnothing。
$$

*证明*：不妨出于拓扑原因假设 $X=\operatorname{Spec}A$ 是仿射且约化的。令

$$
Y=\bigcup_i\operatorname{Spec}B_i
$$

是由有限个仿射开集给出的覆盖，其中 $B_i$ 是 $A$-代数。令

$$
f_i=f|_{\operatorname{Spec}B_i}:\operatorname{Spec}B_i\to\operatorname{Spec}A。
$$

如果能够找到 $\operatorname{Spec}A$ 的稠密开集 $U_i$，使 $U_i\cap\operatorname{im}(f_i)=\varnothing$，那么

$$
U=U_1\cap\cdots\cap U_n\subseteq\operatorname{Spec}A
$$

仍然是稠密开集，且 $U\cap\operatorname{im}(f)=\varnothing$。因此可以分别处理每个 $f_i$，从而不妨设 $Y=\operatorname{Spec}B$，其中 $B$ 是某个 $A$-代数。

令 $K=\operatorname{Frac}A$，则 $\eta\notin\operatorname{im}(f)$ 当且仅当

$$
\operatorname{Spec}(B\otimes_AK)=\operatorname{Spec}B\times_{\operatorname{Spec}A}\operatorname{Spec}K=\varnothing。
$$

这等价于 $B\otimes_AK=0$，也等价于在

$$
B\otimes_AK=B[(A\setminus\{0\})^{-1}]
$$

中有 $1=0$。这个条件等价于存在 $a\in A$、$a\ne0$，使 $a$ 在 $B$ 中为零，换言之

$$
B[a^{-1}]=0。
$$

于是

$$
\operatorname{Spec}B\times_{\operatorname{Spec}A}D(a)=\varnothing，
$$

其中 $D(a)$ 是 $\operatorname{Spec}A$ 的稠密开集。因此

$$
\operatorname{im}(f)\cap D(a)=\varnothing。
$$

**引理 24.4**：设 $X$ 是任意概形，$Z\subseteq X$ 是某个约化闭子概形。如果 $Y$ 是任意约化概形，并有映射 $f:Y\to X$，则 $f$ 经过 $Z$ 分解，当且仅当 $|f|$ 经过 $|Z|$ 分解。

*证明*：这可以在 $Y$ 上局部检验，因此不妨设

$$
Y=\operatorname{Spec}B\longrightarrow U=\operatorname{Spec}A\subseteq X，
$$

此时 $Z\cap U=\operatorname{Spec}A/I$，其中 $I$ 是 $A$ 的根理想。如果 $f$ 经过 $Z$ 分解，拓扑上的陈述显然成立。

反过来，若 $|f|$ 经过 $|Z|$ 分解，则对所有 $a\in I$，$a$ 在 $\operatorname{im}(f)$ 的所有点处都为零，因此 $a$ 在 $B$ 中的像处处为零。由于 $B$ 是约化的，这意味着 $a$ 在 $B$ 中的像为 $0$，即

$$
I\longmapsto0\text{ 在 }B\text{ 中}。
$$

所以 $A\to B$ 经过 $A/I$ 分解，这正是所需结论。

下面的证明需要几个中间引理，我们将在证明过程中给出。

*定理 24.1 的证明*：我们要构造逆函子。给定某个 $K$，需要构造一个局部环空间

$$
C=(|C|,\mathcal O_C)，
$$

使 $C$ 是 $k$ 上紧合、正规、一维的有限型整概形。令

$$
|C|=\operatorname{Spa}(K,k)，
$$

这是上一讲定义的空间。上次还证明了它是谱空间、一维且不可约（以及其他性质）。现在需要定义 $\mathcal O_C$。对任意非空开集 $U\subseteq|C|=\operatorname{Spa}(K,k)$，定义

$$
\mathcal O_C(U)=\{a\in K\mid\forall x\in U，\ x=V\subseteq K，a\in V\}。
$$

也就是说，对所有 $V\in U$ 都有 $a\in V$。

**引理 24.5**：$\mathcal O_C$ 是一个 $k$-代数层。对所有 $x\in|C|$（即 $x$ 对应某个 $V\subseteq K$），有

$$
\mathcal O_{C,x}=V。
$$

*引理 24.5 的证明*：为证明 $\mathcal O_C$ 是层，取

$$
U=U_1\cup\cdots\cup U_n，
$$

并检验相应的等化子。由于有单射

$$
\prod_{i,j}\mathcal O_C(U_i\cap U_j)\hookrightarrow\prod_{i,j}K，
$$

上面的等化子等于

$$
\begin{aligned}
\{(a_1,\ldots,a_n)\in K^n\mid{}&\forall x\in U_i，x=V_i\subseteq K，a_i\in V_i，\\
&\forall i,j，a_i=a_j\}。
\end{aligned}
$$

其中最后的条件 $a_i=a_j$ 来自上面的单射。这又等于

$$
\{a\in K\mid\forall V\subseteq K，a\in V\}=\mathcal O_C(U)。
$$

现在检验茎的性质。取 $x\in|C|$，其对应于某个 $V\subseteq K$。由定义有

$$
\mathcal O_{C,x}\subseteq V。
$$

反过来，取 $a\in V$，则

$$
U=\{W\mid a\in W\}\subseteq|C|
$$

是包含 $x$ 的开集，且 $a\in\mathcal O_C(U)$，所以 $a\in\mathcal O_{C,x}$。

特别地，所有 $\mathcal O_{C,x}$ 都是局部环，因此 $C=(|C|,\mathcal O_C)$ 是一个局部环空间。

**引理 24.6**：设 $C'$ 是 $k$ 上的正规曲线，且 $K(C')=K$，则存在唯一的局部环空间映射

$$
f:C'\longrightarrow C
$$

使如下图表交换：

```tikz {embedFontCss=true}
\begin{tikzcd}
C' \arrow[r,"f"] \arrow[dr] & C \arrow[d] \\
& \operatorname{Spec}k
\end{tikzcd}
```

*引理 24.6 的证明*：有映射

$$
\nu:|C'|\longrightarrow\operatorname{Spa}(K,k)=|C|，
$$

它是连续的。任何 $f$ 在拓扑空间层面都必须是 $\nu$。

若 $x\in|C'|$，则

$$
f_x^{\#}:\mathcal O_{C,f(x)}\longrightarrow\mathcal O_{C',x}
$$

是在 $K$ 上的局部映射，而 $\mathcal O_{C,f(x)}$ 是赋值环。因此由惯常的支配性论证，有

$$
\mathcal O_{C,f(x)}=\mathcal O_{C',x}，
$$

所以 $f(x)$ 对应于包含在 $K$ 中的赋值环 $\mathcal O_{C',x}$。

为了定义

$$
f^{\#}:f^{-1}\mathcal O_C\longrightarrow\mathcal O_{C'}，
$$

需要定义映射 $\mathcal O_C(U)\to\mathcal O_{C'}(U')$，其中 $U'$ 是某个开集 $U\subseteq C$ 在 $\nu$ 下的原像。

不妨令 $U=\operatorname{Spec}A$、$U'=\operatorname{Spec}A'$ 是仿射开集。此时

$$
\operatorname{Frac}A'=K(C')=K，
$$

并且由整环的结构层的层性质，

$$
A'=\{a\in K\mid\forall x\in\operatorname{Spec}A'，a\in A'_x\}。
$$

于是

$$
A'\supseteq\{a\in K\mid\forall y\in U，y=V\subseteq K，a\in V\}=\mathcal O_C(U)，
$$

给出了所需的映射。

**备注 24.7**：此外，如果引理 24.6 的证明中的映射 $U'\to U$ 是双射，则

$$
A'=\mathcal O_{C'}(U')=\mathcal O_C(U)，
$$

这立即导出下一个引理。

**引理 24.8**：在引理 24.6 的情形下，如果曲线 $C'$ 也是分离的，则

$$
f:C'\longrightarrow C
$$

是开浸入。

*引理 24.8 的证明*：映射 $f$ 是开浸入，当且仅当它在拓扑空间层面是开浸入，且

$$
f^{\#}:f^{-1}\mathcal O_C\longrightarrow\mathcal O_{C'}
$$

是同构。由于 $f$ 是 $\nu$，第一个条件来自引理 23.4，第二个条件来自备注 24.7。

**引理 24.9**：我们定义的 $C$ 是 $k$ 上的紧合正规曲线。

*引理 24.9 的证明*：取任意正规有限生成 $k$-代数 $A\subseteq K$，使 $\operatorname{Frac}(A)=K$。于是

$$
C'=\operatorname{Spec}A
$$

是 $k$ 上的分离正规曲线，且 $K(C')=K$，因此由引理 24.8 得到开浸入

$$
f:C'\longrightarrow C，
$$

其像为

$$
\{V\mid A\subseteq V\}。
$$

我们在上一讲已经看到，这些开集实际上覆盖 $C$：给定 $x\in\operatorname{Spa}(K,k)$，即某个 $V\subseteq K$，总能找到 $A$ 使 $A\subseteq V$。[^39]

这说明 $C$ 是 $k$ 上有限型的概形。它是一维且不可约的，因为这对底层空间 $|C|$ 成立；它是约化的，因为所有这些 $A$ 都是约化的。由引理 24.5，$\mathcal O_{C,x}=V$ 都是局部赋值环，因而正规。最后，由构造，$\nu$ 是双射，所以由命题 22.15，$C$ 是紧合的。

于是得到函子

$$
K\longmapsto C(K)=\bigl(\operatorname{Spa}(K,k),\mathcal O_{\operatorname{Spa}(K,k)}\bigr)。
$$

这个函子与 $C\mapsto K(C)$ 互为逆等价，因为由构造

$$
K(C(K))=K，
$$

并且由引理 24.8，$C\to C(K(C))$ 是开浸入，所以只需检验它是空间的同构。然而 $C$ 是紧合的，因此

$$
\nu:|C|\longrightarrow\operatorname{Spa}(K(C),k)=|C(K(C))|
$$

是同胚。

**备注 24.10**：我们完全抽象地构造了概形 $C(K)$，只使用了代数，而没有写出局部方程再将它们粘合。

刚刚证明的大定理说明，任意开正规曲线都知道自己应当如何紧化（嵌入某个紧合对象），也就是说，存在唯一的紧合正规曲线包含它，并且它是一个稠密开子集。

**定理 24.11**：设 $C$ 是域 $k$ 上的紧合曲线，则 $C$ 是射影的。事实上有

$$
C\hookrightarrow\mathbb P_k^3；
$$

当 $k$ 是代数闭域时这一点确定成立，不过 Peter 也相信它对所有域 $k$ 都成立。

**例 24.12（椭圆曲线）**：设 $k$ 是代数闭域，特征不等于 $2$，考察

$$
f=y^2-x^3-ax-b，\qquad a,b\in k，\qquad\Delta=4a^3+27b^2\ne0。
$$

**命题 24.13**：对曲线

$$
C=\operatorname{Spec}A，\qquad A=k[x,y]/(f)，
$$

有：$C$ 正规，当且仅当 $\Delta\ne0$。

*证明*：注意，$A$ 正规等价于 $C$ 光滑，因此应用光滑性的 Jacobian 判别法[^40]即可完成证明。

在这种情形下，$C$ 的正规紧化为

$$
V(Y^2Z-X^3-aXZ^2-bZ^3)\subseteq\mathbb P_k^2。
$$

**例 24.14（超椭圆曲线）**：在超椭圆情形，设

$$
y^2=x^{2n+1}+\cdots+a_1x+a_0，\qquad n\geq2，
$$

则正规紧化并不是像上面那样直接齐次化，而是另一个对象；我们曾在例 9.4 中手工构造过它，并在例 15.3 中再次提及。

[^39]: 取 $a_1,\ldots,a_n\in K$ 生成 $K$ 作为 $k$ 的域扩张；通过将 $a_i$ 替换为 $a_i^{-1}$，不妨假设 $a_i\in V$。然后令 $A$ 为 $k[a_1,\ldots,a_n]\subseteq K$ 的正规化。

[^40]: 习题单 11 的问题 4(ii) 如下：设 $X=V(f_1,\ldots,f_r)\subseteq\mathbb A_k^n$，取 $x=(x_1,\ldots,x_n)\in X(k)$。像实分析中那样定义 Jacobian 矩阵 $J_x\in k^{r\times n}$，即对 $f_i\in k[X_1,\ldots,X_n]$ 取偏导数。令 $d$ 为局部环 $\mathcal O_{X,x}$ 的 Krull 维数。证明 $x$ 是 $X$ 的光滑点，当且仅当 $J_x$ 的秩为 $n-d$。
