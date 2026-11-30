---
title: "代数几何 I 19：分离性与紧合性判别法"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag1-19
category: mathematics/algebraic-geometry/scholze-ag1
order: 19
---

# 19. 分离性与紧合性判别法（2016-12-22）

**定理 19.1**：设 $K$ 是一个域，$A\subseteq K$ 且 $\operatorname{Frac}A=K$，并假设 $A$ 是一个局部环。以下条件等价：

1. $A$ 是 $K$ 的赋值环，即对所有 $x\in K\setminus\{0\}$，$x$ 与 $x^{-1}$ 中至少有一个属于 $A$；
2. 存在一个赋值

   $$
   v:K\longrightarrow\Gamma\cup\{\infty\}
   $$

   使

   $$
   A=\{x\in K\mid v(x)\geq0\}；
   $$

3. 对所有局部环 $A\subseteq B\subseteq K$，如果 $A\hookrightarrow B$ 是局部映射，则

   $$
   A=B。
   $$

*证明*：上次我们证明了第 1、2 部分等价（命题 18.16）。第 1、3 部分等价可见 [2，第 562 页，命题 B.66]。

**推论 19.2**：如果 $K$ 是一个域且 $A\subseteq K$ 是局部子环，则存在赋值环 $V$，使

$$
A\subseteq V\subseteq K，
$$

并且 $A\to V$ 是局部映射。

*证明*：使用 Zorn 引理与定理 19.1 的第 3 个刻画即可。

*定理 18.2 与定理 18.3 的证明*：先假设 $f$ 是分离的，并考虑以下图表。这里 $V$ 是赋值环，$K$ 是其分式域，$a,b:\operatorname{Spec}V\to X$ 是两个映射：

```tikz {embedFontCss=true}
\begin{tikzcd}
\operatorname{Spec}K \arrow[r] \arrow[d] & X \arrow[d,"f"] \\
\operatorname{Spec}V \arrow[r] \arrow[ur,bend left=18,"a"] \arrow[ur,bend right=18,"b"'] & S
\end{tikzcd}
```

由于对角线映射 $\Delta_f$ 是闭浸入，而闭浸入在底变换下保持不变，所以映射

$$
\Delta'_a,\Delta'_b:\operatorname{Spec}V\times_{X\times_SX}X\longrightarrow\operatorname{Spec}V
$$

是闭浸入，并且是 $\operatorname{Spec}K$ 下的概形态射。这意味着

$$
\operatorname{Spec}V\times_{X\times_SX}X=\operatorname{Spec}(V/I)
$$

其中 $I\subseteq V$ 是某个理想。由于我们考察的是在 $\operatorname{Spec}K$ 下的映射，得到如下交换图表：

```tikz {embedFontCss=true}
\begin{tikzcd}
V \arrow[r] \arrow[dr] & V/I \arrow[d] \\
& K
\end{tikzcd}
```

上面的交换图表说明 $V\to V/I$ 是单射，因此 $I=(0)$ 是零理想，且 $V/I=V$。于是

$$
\operatorname{Spec}V\times_{X\times_SX}X=\operatorname{Spec}V，
$$

从而我们的两个映射

$$
\Delta'_a,\Delta'_b:\operatorname{Spec}V\to X\to X\times_SX
$$

相等。这证明了分离性判别法的一个方向。

现在假设 $f$ 是紧合的，需要证明提升的存在性与唯一性。给定图表

```tikz {embedFontCss=true}
\begin{tikzcd}
\operatorname{Spec}K \arrow[r] \arrow[d] & X \arrow[d,"f"] \\
\operatorname{Spec}V \arrow[r] \arrow[ur,bend left=18,"{\phantom{a}}"] \arrow[ur,bend right=18,"{\phantom{b}}"'] & S
\end{tikzcd}
```

可以把 $S$ 替换为 $\operatorname{Spec}V$，把 $X$ 替换为 $X\times_S\operatorname{Spec}V$，所以不妨设 $S=\operatorname{Spec}V$。令 $x\in X$ 为上方映射的像，并令

$$
Z=\overline{\{x\}}\subseteq X。
$$

因为 $|f|$ 是闭映射，$Z$ 在 $\operatorname{Spec}V$ 中的像是非空闭集。因此 $\operatorname{Spec}V$ 的闭点属于这个像。取 $z\in Z\subseteq X$，使其映到 $\operatorname{Spec}V$ 的闭点。

由于 $z\in\overline{\{x\}}$，有自然映射

$$
\mathcal O_{X,z}\longrightarrow\mathcal O_{X,x}，
$$

因为 $z$ 的所有开邻域也都包含 $x$。于是得到映射链

$$
V\longrightarrow\mathcal O_{X,z}\longrightarrow\mathcal O_{X,x}\longrightarrow K，
$$

其复合是单射，因为 $V\to K$ 就是自然包含。令 $B$ 为 $\mathcal O_{X,z}$ 在 $K$ 中的像，则

$$
V\subseteq B\subseteq K，
$$

并且 $B$ 是局部环（它是局部环的商），而 $V\to B$ 是局部映射（因为 $z$ 映到 $\operatorname{Spec}V$ 的闭点）。由定理 19.1 的第 3 部分，$B=V$。于是数据 $(z,\mathcal O_{X,z}\to B=V)$ 定义了一个在 $S=\operatorname{Spec}V$ 上的 $V$-值点；这正是习题单 5 的问题 1 所证明的内容。[^32]

现在已经证明了定理 18.2 与定理 18.3 的一个方向。对于反向蕴含，需要证明

$$
|\Delta_f|\longrightarrow|X\times_SX|
$$

是闭的；为此需要几个引理。

**引理 19.3**：设 $g:Y'\to Y$ 是概形的拟紧态射，则 $g$ 的拓扑像是闭集，当且仅当它关于专化稳定。

*证明*：如果 $g(|Y'|)$ 是闭的，则它显然关于专化稳定。反过来，闭映射在目标上是局部的，因此不妨令 $Y=\operatorname{Spec}B$。此时 $Y$ 是拟紧的，于是 $Y'$ 有一个有限仿射覆盖 $\operatorname{Spec}B_i$。将 $Y'$ 替换为

$$
\coprod_i\operatorname{Spec}B_i=\operatorname{Spec}\left(\prod_iB_i\right)，
$$

可以假设 $Y'=\operatorname{Spec}B'$ 也是仿射的。

现在取 $x\notin g(|Y'|)$，则 $Y_x$ 不与 $g$ 的拓扑像相交，因为这个像关于专化稳定。于是

$$
\varnothing=Y_x\times_YY'=\operatorname{Spec}(B_{\mathfrak p}\otimes_BB')，
$$

从而在环 $B_{\mathfrak p}\otimes_BB'$ 中有 $0=1$。将其写成

$$
B_{\mathfrak p}\otimes_BB'=\mathop{\operatorname{colim}}_{f\notin\mathfrak p}B[f^{-1}]\otimes_BB'，
$$

可知存在 $f\notin\mathfrak p$，使

$$
B[f^{-1}]\otimes_BB'=0。
$$

这意味着

$$
D(f)\times_YY'=\varnothing，
$$

从而

$$
D(f)\cap g(|Y'|)=\varnothing。
$$

因此 $g$ 的拓扑像的补集是开集，故拓扑像是闭集。

**引理 19.4**：设 $X$ 是一个概形，$x\leadsto y$ 是 $X$ 中点的一个专化，令 $K=k(x)$ 为 $x$ 处的剩余域，则存在一个赋值子环

$$
V\subseteq K=\operatorname{Frac}(V)
$$

以及映射 $\operatorname{Spec}V\to X$，将 $\operatorname{Spec}V$ 的闭点映到 $y$。

如果 $X$ 是 Noether 概形，则可以取 $V$ 为离散赋值环。

*证明*：可以将 $X$ 替换为局部化 $X_y=\operatorname{Spec}\mathcal O_{X,y}$，所以不妨设 $X=\operatorname{Spec}A$，其中 $A$ 是局部环，$y$ 是其唯一闭点。现在 $x\in X$ 对应于某个素理想 $\mathfrak p\subseteq A$。还可以将 $A$ 替换为 $A/\mathfrak p$，从而进一步假设 $A$ 是整环，且 $x$ 对应于一般点，即 $A$ 中的零理想。特别地，

$$
K=k(x)=\operatorname{Frac}A。
$$

现在使用推论 19.2 得到一个赋值环 $V$，使 $A\subseteq V\subseteq K$，并且

$$
\operatorname{Spec}V\longrightarrow\operatorname{Spec}A=X
$$

将闭点映到闭点 $y$。

回到定理 18.2 与定理 18.3 的证明。设 $f:X\to S$ 是拟分离的，并满足分离性的赋值判别法。由于 $f$ 拟分离，按定义 $\Delta_f$ 是拟紧的，因此由引理 19.3，只需证明 $\Delta_f$ 的像关于专化稳定。

设 $x\leadsto y$ 是 $X\times_SX$ 中的专化，且 $x\in|\Delta_f|(|X|)$。由引理 19.4 得到如下图表，其中 $\operatorname{Spec}V$ 的闭点映到 $y$：

```tikz {embedFontCss=true}
\begin{tikzcd}
\operatorname{Spec}K=\operatorname{Spec}k(x) \arrow[r] \arrow[d] & X \arrow[d,"\Delta_f"] \\
\operatorname{Spec}V \arrow[r] & X\times_SX
\end{tikzcd}
```

它恰好对应于一个如下形式的图表：

```tikz {embedFontCss=true}
\begin{tikzcd}
\operatorname{Spec}K \arrow[r] \arrow[d] & X \arrow[d,"f"] \\
\operatorname{Spec}V \arrow[r] & S
\end{tikzcd}
```

分离性的赋值判别法告诉我们，这两个映射相等。换言之，

$$
\operatorname{Spec}V\longrightarrow X\xrightarrow{\ \Delta_f\ }X\times_SX
$$

说明 $y\in|\Delta_f|(|X|)$。因此现在只需处理紧合性。

假设 $f:X\to S$ 是拟分离、有限型的，并满足紧合性的赋值判别法。由刚刚证明的定理 18.2，$f$ 是分离的；有限型条件已经具备，所以现在只需证明泛闭性。给定某个 $S'\to S$，可以将 $S$ 替换为 $S'$，将 $X$ 替换为 $X\times_SS'$，因此不妨设 $S=S'$，需要证明

$$
|X|\longrightarrow|S|
$$

是闭映射。

令 $Z\subseteq|X|$ 是闭子集，给 $Z$ 赋予约化子概形结构（见命题 19.5）。于是 $i:Z\to X$ 是一个闭子概形，因而 $i$ 是紧合的，所以满足紧合性的赋值判别法。复合态射同样满足紧合性的赋值判别法，因此不妨将 $X$ 替换为 $Z$。

现在要证明 $f(|X|)\subseteq|S|$ 是闭的。由于 $f$ 有限型，它是拟紧的，所以由引理 19.3，只需证明这个像关于专化稳定。取 $S$ 中的专化 $x\leadsto y$，其中 $x\in f(|X|)$。引理 19.4 给出一个赋值环 $V$，满足

$$
\operatorname{Frac}V=k(x)，
$$

以及如下图表，且 $\operatorname{Spec}V$ 的闭点映到 $y$：

```tikz {embedFontCss=true}
\begin{tikzcd}
\operatorname{Spec}k(x) \arrow[r] \arrow[d] & S \\
\operatorname{Spec}V \arrow[ur]
\end{tikzcd}
```

现在 $X\times_S\operatorname{Spec}k(x)$ 是 $k(x)$ 上的有限型非空概形。令 $K=k(x)$。存在一个有限域扩张 $K'/K$，使得有如下映射：

```tikz {embedFontCss=true}
\begin{tikzcd}
\operatorname{Spec}K' \arrow[r] \arrow[dr] & X\times_S\operatorname{Spec}K \arrow[d] \\
& \operatorname{Spec}K
\end{tikzcd}
```

还可以找到一个赋值环 $V'\subseteq K'$，使 $\operatorname{Spec}V'\to\operatorname{Spec}V$ 是局部映射。于是得到如下图表：

```tikz {embedFontCss=true}
\begin{tikzcd}
\operatorname{Spec}K' \arrow[r] \arrow[d] & X \arrow[d,"f"] \\
\operatorname{Spec}V' \arrow[r] \arrow[ur,dotted] & S
\end{tikzcd}
```

赋值判别法给出虚线映射；由于 $y$ 在 $|\operatorname{Spec}V'|\to|S|$ 的像中，所以 $y$ 也在 $|X|\to|S|$ 的像中。

现在用一个我们已经证明并消化了一段时间的小陈述作总结。

**命题 19.5**：给定概形 $X$，$X$ 的闭约化子概形与 $|X|$ 的闭子集之间存在双射。

*证明*：先令 $X=\operatorname{Spec}A$。约化闭子概形就是形如 $\operatorname{Spec}A/I$ 的概形，其中 $A/I$ 是约化的；这等价于 $A$ 中的理想 $I$ 是根理想，而根理想按定义给出闭集 $V(I)$。一般情形只需将这些对象粘合即可。不过要注意，约化子概形的局部化仍然是约化的。

现在可以容易地证明我们一直等待的定理（回忆定理 16.15）。

**定理 19.6**：态射

$$
f:\mathbb P_{\mathbb Z}^n\longrightarrow\operatorname{Spec}\mathbb Z
$$

是紧合的。

*证明*：我们知道 $f$ 是在 $\operatorname{Spec}\mathbb Z$ 上拟分离且有限型的，因此需要证明：对于所有赋值环 $V$ 与 $K=\operatorname{Frac}(V)$，以下图表存在唯一提升：

```tikz {embedFontCss=true}
\begin{tikzcd}
\operatorname{Spec}K \arrow[r] \arrow[d] & \mathbb P_{\mathbb Z}^n \arrow[d] \\
\operatorname{Spec}V \arrow[r] \arrow[ur,dashed,"l" description] & \operatorname{Spec}\mathbb Z
\end{tikzcd}
```

一种证明方法是说明

$$
\mathbb P^n(V)\longrightarrow\mathbb P^n(K)
$$

是双射；由于我们知道两边分别是什么，可以显式完成这一点。

先假设 $(x_0:\cdots:x_n),(x'_0:\cdots:x'_n)\in\mathbb P^n(V)$ 映到 $\mathbb P^n(K)$ 中的同一点。于是存在某个 $\lambda\in K^\times$，使

$$
x_i=\lambda x'_i
$$

对所有 $i$ 成立。作为 $K$ 的子 $V$-模，有

$$
\begin{aligned}
V&=Vx_0+\cdots+Vx_n\\
&=V\lambda x'_0+\cdots+V\lambda x'_n\\
&=\lambda(Vx'_0+\cdots+Vx'_n)\\
&=\lambda V。
\end{aligned}
$$

因此 $\lambda\in V^\times$，从而映射是单射。

现在取 $\mathbb P^n(K)$ 中的任意点 $(x_0:\cdots:x_n)$，选择 $i$，使对所有其他 $j$ 都有 $v(x_i)\leq v(x_j)$。于是

$$
(x_0:\cdots:x_n)=\left(\frac{x_0}{x_i}:\cdots:\frac{x_n}{x_i}\right)，
$$

其中 $x_j/x_i\in V$，因为

$$
v(x_j/x_i)\geq0。
$$

这些元素生成 $V$，因为 $x_i/x_i=1$。所以映射也是满射，证明完成。

[^32]: 设 $R$ 是一个局部环，$S=\operatorname{Spec}R$，$s\in S$ 是唯一闭点。证明对每个概形 $X$，映射

$$
\operatorname{Hom}(S,X)\longrightarrow\{(x\in X,\ \varphi:\mathcal O_{X,x}\to R)\mid\varphi\text{ 是局部环同态}\}
$$

将概形态射 $f:S\to X$ 送到二元组 $(f(s),\mathcal O_{X,f(s)}\to\mathcal O_{S,s}\cong R)$，是一个双射。
