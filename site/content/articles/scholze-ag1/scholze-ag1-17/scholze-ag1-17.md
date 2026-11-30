---
title: "代数几何 I 17：内部 Hom 层与仿射态射"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag1-17
category: mathematics/algebraic-geometry/scholze-ag1
order: 17
---

# 17. 内部 Hom 层与仿射态射（2016-12-15）

**命题 17.1**：设 $X$ 是一个拓扑空间，$\mathcal F$ 与 $\mathcal G$ 是 $X$ 上的层，则赋值

$$
U\longmapsto\operatorname{Hom}_{\operatorname{Sh}(U)}(\mathcal F|_U,\mathcal G|_U)
$$

是一个预层，称为 $\operatorname{Hom}(\mathcal F,\mathcal G)$。

**备注 17.2（注意）**：人们可能会想到的、简单而或许更“自然”的赋值是

$$
U\longmapsto\operatorname{Hom}(\mathcal F(U),\mathcal G(U))，
$$

但这甚至不是一个预层，因为我们没有办法定义限制映射。

*证明*：如果 $U$ 被开集 $U_i$ 覆盖，并且有映射

$$
\varphi_i:\mathcal F|_{U_i}\longrightarrow\mathcal G|_{U_i}
$$

在交集上相同，那么需要找到一个唯一的映射 $\varphi:\mathcal F|_U\to\mathcal G|_U$，其限制为这些 $\varphi_i$。对所有 $V\subseteq U$，可以用 $V\cap U_i$ 覆盖 $V$；于是 $\mathcal F(V)$ 与 $\mathcal G(V)$ 就是对应于这个覆盖的等化子。$\varphi_i(V\cap U_i)$ 给出了两个等化子图表之间的映射，因此得到唯一的诱导映射

$$
\varphi_V:\mathcal F(V)\longrightarrow\mathcal G(V)。
$$

这些映射组成所需的层映射 $\varphi$。

上面的命题可以专门应用于带环空间与 $\mathcal O_X$-模。

**命题 17.3**：设 $(X,\mathcal O_X)$ 是带环空间，$\mathcal F,\mathcal G$ 是 $\mathcal O_X$-模层，则赋值

$$
U\longmapsto\operatorname{Hom}_{\mathcal O_X}(\mathcal F|_U,\mathcal G|_U)
$$

定义了一个 $\mathcal O_X$-模层，记为

$$
\operatorname{Hom}_{\mathcal O_X}(\mathcal F,\mathcal G)。
$$

*证明*：证明与上面的证明类似，只需注意在每一步中还保持了 $\mathcal O_X$-模结构。

**例 17.4**：设 $X$ 是一个概形，$\mathcal F,\mathcal G$ 是两个拟凝聚层，则对所有仿射开集 $U=\operatorname{Spec}A\subseteq X$，有

$$
\operatorname{Hom}_{\mathcal O_X}(\mathcal F,\mathcal G)(U)\cong\operatorname{Hom}_A(\mathcal F(U),\mathcal G(U))，
$$

尽管有上面的警告。这恰恰是因为仿射概形上的拟凝聚层就是 $A$-模。要使这一点成立，确实需要拟凝聚层与仿射概形！

**备注 17.5（注意）**：如果 $X$ 是概形，且 $\mathcal F$ 与 $\mathcal G$ 是 $X$ 上的拟凝聚层，那么一般而言内部 Hom 层

$$
\operatorname{Hom}_{\mathcal O_X}(\mathcal F,\mathcal G)
$$

并不是拟凝聚的。不过有下面这个命题，但需要先给出一个定义。

**定义 17.6**：如果存在 $X$ 的仿射开覆盖 $\{U_i=\operatorname{Spec}A_i\}$，使得 $\mathcal F(U_i)$ 是有限呈示的 $A_i$-模，则称拟凝聚层 $\mathcal F$ 是有限呈示的。

**命题 17.7**：如果 $\mathcal F$ 是 $X$ 上有限呈示的拟凝聚层，那么对所有仿射开集 $U=\operatorname{Spec}A\subseteq X$，$\mathcal F(U)$ 都是有限呈示的 $A$-模。

*证明*：论证与有限生成情形相同。关键步骤如下：如果 $X=\operatorname{Spec}A$，我们已经知道 $M=\mathcal F(X)$ 是有限生成的 $A$-模，因此取某个有限的 $n$，得到满射 $A^n\to M$，从而得到满射

$$
\mathcal O_X^n\longrightarrow\mathcal F。
$$

令 $\mathcal G=\ker(\mathcal O_X^n\to\mathcal F)$，则 $\mathcal G$ 仍是有限型的 $\mathcal O_X$-模，所以 $\mathcal G(X)$ 是有限生成的，并且

$$
M=A^n/\mathcal G(X)
$$

是有限呈示的。

**命题 17.8**：如果 $X$ 是一个概形，$\mathcal F$ 与 $\mathcal G$ 是拟凝聚层，且 $\mathcal F$ 有限呈示，则

$$
\operatorname{Hom}_{\mathcal O_X}(\mathcal F,\mathcal G)
$$

是拟凝聚的。

注意，如果 $X$ 是 Noether 概形，则 $\mathcal O_X$-模的有限型等价于有限呈示。因此，相干层通过了这个检验。

*证明*：设 $U=\operatorname{Spec}A\subseteq X$，$f\in A$。需要证明以下映射是同构：

$$
\operatorname{Hom}_{\mathcal O_X|_U}(\mathcal F|_U,\mathcal G|_U)
\longrightarrow
\operatorname{Hom}_{\mathcal O_X|_{D(f)}}(\mathcal F|_{D(f)},\mathcal G|_{D(f)})，
$$

其中左侧是一个 $A$-模，右侧是一个 $A[f^{-1}]$-模。这是一个局部问题，因此为简化记号，令 $X=U=\operatorname{Spec}A$，于是对某些 $A$-模 $M,N$，有

$$
\mathcal F=\widetilde M，\qquad\mathcal G=\widetilde N。
$$

于是等价的问题是证明

$$
\operatorname{Hom}_A(M,N)[f^{-1}]
\longrightarrow
\operatorname{Hom}_{A[f^{-1}]}(M[f^{-1}],N[f^{-1}])
$$

是同构。

由于 $\mathcal F$ 有限呈示，取一个正合列

$$
A^m\longrightarrow A^n\longrightarrow M\longrightarrow0。
$$

局部化是正合的，因此也有

$$
A^m[f^{-1}]\longrightarrow A^n[f^{-1}]\longrightarrow M[f^{-1}]\longrightarrow0。
$$

对这两个正合列分别取 $\operatorname{Hom}_A(-,N)$ 与 $\operatorname{Hom}_{A[f^{-1}]}(-,N[f^{-1}])$，并回忆这些函子是左正合的，得到三个正合序列；其中最后一个由第一个局部化得到：

$$
0\longrightarrow\operatorname{Hom}_A(M,N)\longrightarrow\operatorname{Hom}_A(A^n,N)\cong N^n\longrightarrow\operatorname{Hom}_A(A^m,N)\cong N^m，
$$

$$
0\longrightarrow\operatorname{Hom}_{A[f^{-1}]}(M[f^{-1}],N[f^{-1}])
\longrightarrow\operatorname{Hom}_{A[f^{-1}]}(A^n[f^{-1}],N[f^{-1}])
\longrightarrow\operatorname{Hom}_{A[f^{-1}]}(A^m[f^{-1}],N[f^{-1}])，
$$

以及

$$
0\longrightarrow\operatorname{Hom}_A(M,N)[f^{-1}]
\longrightarrow\operatorname{Hom}_A(A^n,N)[f^{-1}]
\longrightarrow\operatorname{Hom}_A(A^m,N)[f^{-1}]。
$$

后两个正合序列组成如下带正合行的交换图表：

```tikz {embedFontCss=true}
\begin{tikzcd}[column sep=large]
0 \arrow[r] & \operatorname{Hom}_A(M,N)[f^{-1}] \arrow[r] \arrow[d] & N^n[f^{-1}] \arrow[r] \arrow[d] & N^m[f^{-1}] \arrow[d] \\
0 \arrow[r] & \operatorname{Hom}_{A[f^{-1}]}(M[f^{-1}],N[f^{-1}]) \arrow[r] & \operatorname{Hom}_{A[f^{-1}]}(A^n[f^{-1}],N[f^{-1}]) \arrow[r] & \operatorname{Hom}_{A[f^{-1}]}(A^m[f^{-1}],N[f^{-1}])
\end{tikzcd}
```

由于局部化与有限直和交换，中间映射是同构；右侧映射因为相应的有限生成模而是单射。这说明左侧水平映射是同构，证明完成。

**例 17.9**：如果 $\mathcal L$ 是 $X$ 上的线丛，则其对偶线丛 $\mathcal L^\vee$（满足

$$
\mathcal L\otimes\mathcal L^\vee\cong\mathcal O_X
$$

）由

$$
\mathcal L^\vee=\operatorname{Hom}_{\mathcal O_X}(\mathcal L,\mathcal O_X)
$$

给出。由于 $\mathcal L$ 显然是有限呈示的，所以它是拟凝聚的。更一般地，给定 $X$ 上的任意向量丛 $\mathcal E$，则 $\mathcal E$ 是有限呈示的，而 $\mathcal E^\vee$ 就是自然的定义。

现在进入一个稍新的部分，其中包含一些新定义。

**定义 17.10**：概形态射 $f:X\to S$ 称为仿射的，如果 $S$ 有一个仿射开覆盖 $\{U_i\}$，使得对所有 $i$，$f^{-1}(U_i)$ 都是 $X$ 中的仿射概形。

首先证明定义之后所预期的命题。

**命题 17.11**：如果 $f:X\to S$ 是仿射态射，那么对所有 $S$ 中的仿射开集 $U\subseteq S$，逆像 $f^{-1}(U)$ 是 $X$ 中的仿射开集。此外，对固定的 $S$，从到 $S$ 的仿射态射范畴到拟凝聚 $\mathcal O_S$-代数的逆范畴的函子

$$
(f:Y\to S)\longmapsto f_*\mathcal O_Y
$$

是范畴等价。

逆函子记为

$$
\mathcal A\longmapsto\operatorname{Spec}_{\mathcal O_S}\mathcal A，
$$

称为 $\mathcal A$ 的相对谱。我们在习题单 7 的问题 1 中证明过这个概形表示一个函子（见备注 17.14）。

*证明*：先令 $S=\operatorname{Spec}A$。需要检验 $f$ 同时拟紧且拟分离。这是因为这两个性质都是 LOCT，而仿射概形是拟紧且拟分离的。于是 $f_*\mathcal O_X$ 是拟凝聚的 $\mathcal O_S$-代数，因此在此情形下

$$
f_*\mathcal O_X=\widetilde B
$$

其中 $B$ 是某个 $A$-代数。现在断言 $X=\operatorname{Spec}B$。注意

$$
B=\Gamma(S,f_*\mathcal O_X)=\Gamma(X,\mathcal O_X)，
$$

所以有概形映射：

```tikz {embedFontCss=true}
\begin{tikzcd}
X \arrow[dr] \arrow[rr,"\varphi"] && \operatorname{Spec}B \arrow[dl] \\
& \operatorname{Spec}A &
\end{tikzcd}
```

为了检验 $\varphi$ 是同构，只需在 $S$ 上局部检查；而局部地这正是仿射态射的假设。

现在，如果 $S=\operatorname{Spec}A$ 是仿射的，则到 $S$ 的仿射态射 $Y\to S$ 通过函子 $Y\mapsto\Gamma(Y,\mathcal O_Y)$ 与 $A$-代数范畴等价，于是得到等价链

$$
\{\text{到 }S\text{ 的仿射态射}\}
\simeq\{A\text{-代数}\}
\simeq\{\text{拟凝聚的 }\mathcal O_S\text{-代数}\}。
$$

由此得到

$$
\Gamma(Y,\mathcal O_Y)=f_*\mathcal O_Y，
$$

这来自 $f_*\mathcal O_Y$ 是拟凝聚的事实。因此复合函子是范畴等价。一般情形下，从到 $S$ 的仿射态射到拟凝聚 $\mathcal O_S$-代数的等价

$$
Y\longmapsto f_*\mathcal O_Y
$$

来自一般的粘合引理。[^28]

**命题 17.12**：仿射态射组成的类满足 COMP、BC、PROD 与 LOCT。

*证明*：这些证明都很直接，细节见 Görtz–Wedhorn [2，命题 12.3，第 321 页]。

在底变换下，如果 $\varphi:S'\to S$ 是概形态射，那么仿射映射 $Y\to S$ 被送到仿射映射

$$
Y\times_SS'\longrightarrow S'。
$$

相应的拟凝聚 $\mathcal O_S$-代数映射把 $\mathcal A$ 送到 $\varphi^*\mathcal A$。

**命题 17.13**：给定一个仿射映射 $f:X\to S$，则 $f$ 是分离的。

*证明*：两个性质都是 LOCT，因此可以假设 $S$ 是仿射的。在此情形下 $X$ 也是仿射的，而仿射概形之间的映射是分离的。

**备注 17.14**：如果 $S$ 是概形，$\mathcal A$ 是拟凝聚的 $\mathcal O_S$-代数，则

$$
\operatorname{Spec}_{\mathcal O_S}\mathcal A
$$

（$\mathcal A$ 的相对概形）表示概形在 $S$ 上的函子

$$
(f:Y\to S)\longmapsto\operatorname{Hom}_{\mathcal O_S\text{-alg}}(\mathcal A,f_*\mathcal O_Y)。
$$

这是习题单 7 的问题 1 中证明的。[^29]

**例 17.15**：如果 $\mathcal E$ 是 $S$ 上的向量丛，则有一个总空间向量丛 $V(\mathcal E)$，它是 $S$ 上的一个概形，其结构映射是仿射的，因为局部地 $V(\mathcal E)$ 就是

$$
\mathbb A^n\times S\longrightarrow S。
$$

事实上，可以显式写成

$$
V(\mathcal E)\cong\operatorname{Spec}_{\mathcal O_S}\operatorname{Sym}^{\bullet}\mathcal E^\vee。
$$

自由 $A$-模 $A^n$ 的对称代数是 $M$ 上的自由 $A$-代数，即

$$
\operatorname{Sym}^{\bullet}M\cong A[X_1,\ldots,X_n]。
$$

一般地，有泛性质

$$
\operatorname{Hom}_{A\text{-mod}}(M,B)\cong\operatorname{Hom}_{A\text{-alg}}(\operatorname{Sym}^{\bullet}M,B)，
$$

对所有 $A$-代数 $B$ 成立。因此 $\operatorname{Sym}$ 是从 $A$-代数到 $A$-模的遗忘函子的左伴随自由函子。

证明

$$
V(\mathcal E)\cong\operatorname{Spec}_{\mathcal O_S}\operatorname{Sym}^{\bullet}\mathcal E^\vee
$$

可以通过比较两个概形分别表示的函子得到；回忆 $V(\mathcal E)$ 表示函子

$$
(f:Y\to S)\longmapsto\Gamma(Y,f^*\mathcal E)。
$$

有自然的同构链

$$
\begin{aligned}
\Gamma(Y,f^*\mathcal E)
&\cong\operatorname{Hom}_{\mathcal O_Y}(f^*\mathcal E^\vee,\mathcal O_Y)\\
&\cong\operatorname{Hom}_{\mathcal O_S}(\mathcal E^\vee,f_*\mathcal O_Y)\\
&\cong\operatorname{Hom}_{\mathcal O_S\text{-alg}}(\operatorname{Sym}^{\bullet}\mathcal E^\vee,f_*\mathcal O_Y)。
\end{aligned}
$$

现在这似乎有些离题，但它会稍微激励下一讲。下一讲将讨论紧合性的赋值判别法。回忆，紧合态射是分离的、有限型的且泛闭的。作为一个（非）例子，考察以下情形。

**例 17.16（非例）**：令 $k$ 是一个域，考虑典范映射

$$
\mathbb A_k^1\longrightarrow\operatorname{Spec}k。
$$

这个映射不是泛闭的，因此不是紧合的。令 $S'=\mathbb A_k^1$，则

$$
X\times_SS'\cong\mathbb A_k^2\longrightarrow\mathbb A_k^1=S'。
$$

取

$$
Z=V(xy-1)\subseteq\mathbb A_k^2=\operatorname{Spec}k[x,y]，
$$

则 $Z$ 在 $\mathbb A_k^1$ 中的像不是闭集，恰好是

$$
\mathbb A_k^1\setminus\{0\}。
$$

为了证明 $\mathbb P_{\mathbb Z}^n\to\operatorname{Spec}\mathbb Z$ 是闭映射，需要证明，如果 $\mathbb A_k^1\setminus\{0\}$ 在像中，那么 $\{0\}$ 也在像中，或者进行类似的论证。

为此需要概形的泛点。对代数簇而言，这种方法永远不会奏效，并且会彻底失败。在概形情形，我们可以等价地说：如果 $\mathbb A_k^1$ 的泛点在像中，那么 $0$ 也在像中。这个概形理论情形的优点是，我们只需要谈论概形上的两个点，而不是更多的点。事实上，可以把这个定理归结为关于

$$
(\mathbb A_k^1)_{(0)}=\operatorname{Spec}k[t]_{(t)}
$$

的陈述，而这是一个离散赋值环。

[^28]: 见 [4，标签 01JF，引理 25.15.4]。

[^29]: 给定概形 $S$ 与拟凝聚 $\mathcal O_X$-代数 $\mathcal A$，证明函子

$$
(f:Y\to S)\longmapsto\operatorname{Hom}_{\mathcal O_S\text{-alg}}(\mathcal A,f_*\mathcal O_Y)
$$

在概形的 $S$-范畴上可表。
