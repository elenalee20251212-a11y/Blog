---
title: "代数几何 I 26：充足线丛与拟射影性"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag1-26
category: mathematics/algebraic-geometry/scholze-ag1
order: 26
---

# 26. 充足线丛与拟射影性（2017-01-31）

**备注 26.1**：按定义，$L$ 是充足的，当且仅当对某个 $m\geq 1$，$L^{\otimes m}$ 是充足的，当且仅当对所有 $m\geq 1$，$L^{\otimes m}$ 都是充足的。

回忆定理 25.7。我们将在今天结束前证明这个定理，不过会先使用另外四个更一般的引理。

**引理 26.2**：令 $X=\operatorname{Spec}A$，且 $\mathcal{L}=\widetilde{L}$ 是 $X$ 上的一个线丛。则 $\mathcal{L}$ 是充足的。此外，对任意 $s\in\Gamma(X,\mathcal{L}^{\otimes m})$，开集 $D(s)\subseteq X$ 都是仿射的（尽管它不一定是主开集）。

*证明*：首先，对每个 $s\in\Gamma(X,\mathcal{L}^{\otimes m})=L^{\otimes m}$，我们检查 $D(s)$ 是仿射的。等价地，我们可以证明包含映射

$$
j:D(s)\lhook\joinrel\longrightarrow X
$$

是仿射映射。仿射映射可以在 $X$ 上局部检查，因此不妨设我们的线丛是平凡的，于是可以假设 $\mathcal{L}\cong\mathcal{O}_X$，从而 $L\cong A$。此时 $s\in L^{\otimes m}=A$，所以 $s$ 只是一个函数 $f\in A$，并且 $D(s)=D(f)$，这就是一个主开集，因而是仿射的。

为了看出 $\mathcal{L}$ 是充足的，我们需要证明可以用这样的 $D(s)$ 覆盖 $X$。这是显然的：对于 $x\in X$ 为闭点的情形，可以将 $\mathcal{L}\otimes k(x)$ 的一个生成元提升到 $A$ 中。

**备注 26.3**：还有另一种证明上述引理的方法，而且很快我们还会把它进一步推广。我们可以定义环 $A[s^{-1}]$。严格说来，它不是 $A$ 在 $s\in\Gamma(\operatorname{Spec}A,\mathcal{L}^{\otimes m})$ 处的局部化，因为这种说法没有意义；准确地说，它是如下图表的余极限：

```tikz {embedFontCss=true}
\begin{tikzcd}[column sep=large]
A \arrow[r, "\cdot s"] & L \arrow[r, "\cdot s"] & L^{\otimes 2} \arrow[r, "\cdot s"] & \cdots
\end{tikzcd}
```

这个环带有由映射

$$
L^{\otimes i}\otimes L^{\otimes j}\longrightarrow L^{\otimes(i+j)}
$$

所诱导的显然的加法与乘法。于是

$$
D(s)=\operatorname{Spec}A[s^{-1}]。
$$

当 $\mathcal{L}=A$ 时，我们已经见过类似的结果，因为上面的余极限在这种情形下就是 $A$ 在元素 $s\in A$ 处的局部化。

**引理 26.4**：令 $X$ 是一个带有充足线丛 $\mathcal{L}$ 的概形，则 $X$ 是拟紧且拟分离的。

事实上，我们将在一张习题单中证明[^42] $X$ 是分离的，所用的是分离性的赋值判别法。

*证明*：$X$ 是拟紧的这一事实就在带有充足线丛 $\mathcal{L}$ 的定义中。拟分离性可以如下证明。取 $m\geq 1$ 以及 $s_1,\ldots,s_n\in\Gamma(X,\mathcal{L}^{\otimes m})$，使得 $U_i=D(s_i)$ 是仿射的并覆盖 $X$。于是

$$
\begin{aligned}
U_i\cap U_j&=D(s_i)\cap D(s_j)\\
&=X\setminus\bigl(V(s_i)\cup V(s_j)\bigr)\\
&=X\setminus V(s_is_j)=D(s_is_j)。
\end{aligned}
$$

而 $D(s_is_j)\subseteq D(s_i)=\operatorname{Spec}A_i$，所以由引理 26.2，$D(s_is_j)$ 是仿射的，因而是拟紧的。

[^42]: 习题单 14 的问题 4 要求我们证明带有充足线丛的概形是分离的。

现在给出推广备注 26.3 的引理。

**引理 26.5**：令 $X$ 是拟紧、拟分离的概形，$\mathcal{L}$ 是 $X$ 上的线丛，$s\in\Gamma(X,\mathcal{L})$，并令 $\mathcal{M}$ 是 $X$ 上的拟凝聚层。则 $\Gamma(D(s),\mathcal{M})$ 可以计算为如下图表的余极限：

```tikz {embedFontCss=true}
\begin{tikzcd}[column sep=large]
\Gamma(X,\mathcal{M}) \arrow[r, "\cdot s"] & \Gamma(X,\mathcal{M}\otimes\mathcal{L}) \arrow[r, "\cdot s"] & \Gamma(X,\mathcal{M}\otimes\mathcal{L}^{\otimes 2}) \arrow[r, "\cdot s"] & \cdots
\end{tikzcd}
```

**备注 26.6**：注意，由乘以 $s$ 定义的映射

$$
\mathcal{O}_{D(s)}\longrightarrow\mathcal{L}|_{D(s)}
$$

是同构，因为 $s$ 在 $D(s)$ 上是一个单位。另设 $X=\operatorname{Spec}A$，$\mathcal{L}=\mathcal{O}_X$，$f\in A=\Gamma(X,\mathcal{L})$，且 $\mathcal{M}\cong\widetilde{M}$，那么引理 26.5 只是告诉我们

$$
\Gamma(D(f),\mathcal{M})=M[f^{-1}]，
$$

这正是我们已经知道的结果。

*证明*：证明本质上是形式的层论论证。首先用有限多个仿射开集 $U_i=\operatorname{Spec}A_i$ 覆盖 $X$，使得 $\mathcal{L}|_{U_i}\cong\mathcal{O}_{U_i}$，并且每个交集 $U_i\cap U_j$ 都是有限个仿射开集 $U_{i,j,k}$ 的并。于是我们的等化子图表可以用直和代替，从而得到

$$
\Gamma(D(s),\mathcal{M})=\operatorname{eq}\left(\bigoplus_i\Gamma(D(s)\cap U_i,\mathcal{M})\rightrightarrows\bigoplus_{i,j,k}\Gamma(D(s)\cap U_{i,j,k},\mathcal{M})\right)。
$$

按照备注 26.6，我们可以用沿着乘以 $s$ 的余极限替换每一个 $\Gamma(D(s)\cap V,\mathcal{M})$，因为仿射情形已经理解了。然后利用这个序列余极限是正合的这一事实，得到

$$
\begin{aligned}
\operatorname*{colim}_{m,\,\cdot s}\operatorname{eq}\left(\bigoplus_i\Gamma(D(s)\cap U_i,\mathcal{M}\otimes\mathcal{L}^{\otimes m})\rightrightarrows\bigoplus_{i,j,k}\Gamma(D(s)\cap U_{i,j,k},\mathcal{M}\otimes\mathcal{L}^{\otimes m})\right)。
\end{aligned}
$$

由层的性质，这恰好就是沿着乘以 $s$ 的映射

$$
\Gamma(X,\mathcal{M}\otimes\mathcal{L}^{\otimes m})
$$

所取的余极限，结论得证。

**引理 26.7**：令 $X$ 是拟紧概形，$\mathcal{L}$ 是 $X$ 上的线丛。则 $\mathcal{L}$ 是充足的，当且仅当对任意 $m\geq 1$ 以及任意 $s\in\Gamma(X,\mathcal{L}^{\otimes m})$ 所得到的开集 $D(s)$ 构成 $X$ 的拓扑基。

*证明*：设 $\mathcal{L}$ 是充足的，取 $s_1,\ldots,s_n\in\Gamma(X,\mathcal{L}^{\otimes m})$，使得

$$
U_i=D(s_i)=\operatorname{Spec}A_i
$$

是覆盖 $X$ 的仿射开集。为简单起见且不失一般性，取 $m=1$。任取开集 $U\subseteq X$，则 $U$ 被各种 $D_{U_i}(f_i)$ 覆盖，其中 $f_i\in A_i$；因此不失一般性，可以设 $U=D_{U_i}(f_i)$，其中 $i$ 固定且 $f_i\in A_i$。现在，由引理 26.5，

$$
f_i\in\Gamma(D(s_i),\mathcal{O}_X)=\operatorname*{colim}_{\cdot s_i}\Gamma(X,\mathcal{L}^{\otimes m})。
$$

所以存在 $m\geq 1$ 以及 $\widetilde{f_i}\in\Gamma(X,\mathcal{L}^{\otimes m})$，使得

$$
f_i=\frac{\widetilde{f_i}|_{U_i}}{s_i^m}。
$$

于是

$$
U_i=D(s_i)\supseteq D(s_i\widetilde{f_i})=D_{U_i}(s_i\widetilde{f_i}|_{U_i})=D_{U_i}(f_i)=U，
$$

因为 $s_i$ 在 $U_i$ 上可逆。这就证明了一个方向。

反过来，我们必须证明形如 $D(s)$ 的仿射开子集仍然覆盖 $X$。令 $x\in X$，并取 $x\in U=\operatorname{Spec}A\subseteq X$。根据假设，存在 $m\geq 1$ 以及 $s\in\Gamma(X,\mathcal{L}^{\otimes m})$，使得 $D(s)\subseteq U$ 且 $x\in D(s)$。于是

$$
D(s)=D_U(s|_U)\subseteq U，
$$

由引理 26.2 可知它是仿射的。

**推论 26.8**：若 $f:X\to Y$ 是一个局部闭浸入，且 $\mathcal{L}$ 是 $Y$ 上的充足线丛，则 $f^*\mathcal{L}$ 是 $X$ 上的充足线丛。

特别地，这说明若 $f:X\to\mathbb{P}^N_k$ 是拟射影的，则 $f^*\mathcal{O}(1)$ 是 $X$ 上的充足线丛，因此我们已经完成了定理 25.7 的一半证明。

*证明*：令 $f$ 是一个先开浸入后闭浸入的复合，我们分别处理这两种情形。先设 $f$ 是闭浸入，于是对某个 $n\geq 1$，存在 $s_1,\ldots,s_n\in\Gamma(Y,\mathcal{L}^{\otimes m})$，使得所有 $D(s_i)$ 都是仿射的并覆盖 $Y$。令

$$
t_i=f^*s_i\in\Gamma(X,f^*\mathcal{L}^{\otimes m})。
$$

于是得到由包含映射和 $f$ 构成的如下拉回方块：

```tikz {embedFontCss=true}
\begin{tikzcd}[column sep=large, row sep=large]
D(t_i)=D(s_i)\cap X \arrow[r, hook] \arrow[d, hook] & X \arrow[d, hook, "f"] \\
D(s_i) \arrow[r, hook] & Y
\end{tikzcd}
```

由于 $f$ 是闭浸入，所以 $f$ 是仿射映射，因而 $D(t_i)$ 是仿射的；而且显然 $X$ 被这些 $D(t_i)$ 覆盖，因为 $D(s_i)$ 覆盖 $Y$。

如果 $f$ 是开浸入，则直接应用引理 26.7。

现在终于可以证明：域 $k$ 上的有限型概形是拟射影的，当且仅当它具有一个充足线丛。

*定理 25.7 的证明*：若概形 $X$ 是拟射影的，那么由对每个 $n$，$\mathbb{P}^n_k$ 上都有充足线丛 $\mathcal{O}(1)$，再由推论 26.8，$X$ 具有一个充足线丛。

反过来，设 $\mathcal{L}$ 是一个充足线丛。于是存在截面 $s_i\in\Gamma(X,\mathcal{L}^{\otimes m})$，使得

$$
U_i=D(s_i)=\operatorname{Spec}A_i
$$

是覆盖 $X$ 的仿射开集。像往常一样，不失一般性地取 $m=1$。由于我们的概形是有限型的，所有 $A_i$ 都是有限生成的 $k$-代数；令 $x_{ij}\in A_i$ 生成 $A_i$ 作为 $k$-代数。由引理 26.5，

$$
A_i=\operatorname*{colim}_{\cdot s_i}\Gamma(X,\mathcal{L}^{\otimes m})，
$$

所以当 $m\gg 0$ 时，由于 $i,j$ 都在有限指标集内，我们可以选择同一个 $m$。于是可以找到截面 $\widetilde{x}_{ij}\in\Gamma(X,\mathcal{L}^{\otimes m})$，使得

$$
x_{ij}=\frac{\widetilde{x}_{ij}|_{U_i}}{s_i^m}。
$$

我们断言如下数据

$$
\bigl(\mathcal{L}^{\otimes m},s_1^m,\ldots,s_n^m,(\widetilde{x}_{ij})_{i,j}\bigr)\tag{26.9}
$$

定义了一个映射

$$
f:X\longrightarrow\mathbb{P}^{n+nN-1}_k，
$$

其中 $i$ 遍历 $1,\ldots,n$，$j$ 遍历 $1,\ldots,N$。为证明这一点，我们需要说明 $s_1^m,\ldots,s_n^m$ 及 $(\widetilde{x}_{ij})_{i,j}$ 生成 $\mathcal{L}^{\otimes m}$。事实上，我们已经看到了 $s_1^m,\ldots,s_n^m$ 生成 $\mathcal{L}^{\otimes m}$，因为 $X$ 被 $D(s_i)$ 覆盖，并且乘以 $s_i^{-m}$ 给出

$$
\mathcal{O}_X|_{U_i}\cong\mathcal{L}^{\otimes m}|_{U_i}。
$$

这说明式 (26.9) 中的数据确实定义了

$$
f:X\longrightarrow\mathbb{P}^{n+nN-1}_k。
$$

不过，还需要检查这样的 $f$ 是一个局部闭浸入。更精确地，令

$$
\mathbb{P}^{n+nN-1}_k=\bigcup_{\alpha=1}^{n+nN}V_\alpha
$$

是射影空间的标准开覆盖，则我们断言 $f$ 分解为

$$
X\longrightarrow\bigcup_{\alpha=1}^nV_\alpha\longrightarrow\mathbb{P}^{n+nN-1}_k，\tag{26.10}
$$

其中第一个映射是闭浸入，第二个映射是开浸入。事实上，对 $\alpha=1,\ldots,n$，$V_\alpha$ 在 $X$ 中的原像是

$$
D(s_\alpha^m)=D(s_\alpha)\subseteq X，
$$

而 $X$ 被这些仿射开集覆盖，所以 $X$ 确实映入

$$
\bigcup_{\alpha=1}^nV_\alpha\subseteq\mathbb{P}^{n+nN-1}_k。
$$

为了看出第一个映射是闭浸入，只需证明

$$
\operatorname{Spec}A_\alpha=D(s_\alpha)\longrightarrow V_\alpha=\operatorname{Spec}k[(X_i)_i]
$$

是仿射概形的闭浸入；换言之，需要证明它所诱导的 $k$-代数映射

$$
k[(X_i)_i]\longrightarrow A_\alpha
$$

是满射。回忆 $V_\alpha$ 是 $\mathbb{P}^{n+nN-1}_k$ 的标准仿射开集，因此如果需要，我们可以写出 $k[(X_i)_i]$ 的生成元。其中一部分生成元映射到

$$
x_{\alpha b}=\frac{\widetilde{x}_{\alpha b}|_{U_\alpha}}{s_\alpha^m}，
$$

但这些元素生成 $A_\alpha$ 作为 $k$-代数。复合映射 (26.10) 中的第二个映射显然是开浸入，故证明完毕。
