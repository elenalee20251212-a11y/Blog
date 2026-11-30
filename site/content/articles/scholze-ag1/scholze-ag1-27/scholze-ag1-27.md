---
title: "代数几何 I 27：分离曲线是拟射影的"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag1-27
category: mathematics/algebraic-geometry/scholze-ag1
order: 27
---

# 27. 分离曲线是拟射影的（2017-02-02）

今天我们想证明如下定理，其中定理 25.7 将是证明中的关键工具。

**定理 27.1**：令 $X$ 是域 $k$ 上的分离正规曲线，则 $X$ 是拟射影的。此外，若 $X$ 是紧合的，则 $X$ 是射影的。

**备注 27.2**：这个断言可以在更一般的情形下成立，但我们的证明并不能处理那些情形。例如，域 $k$ 上任意分离的、有限型的一维概形都是拟射影的。还要回忆命题 25.3，它给出了这里的“此外”部分。

首先我们将使用充足性的另一种刻画。

**命题 27.3**：令 $X$ 是一个诺特概形，$\mathcal{L}$ 是 $X$ 上的线丛，则以下条件等价：

1. $\mathcal{L}$ 在 $X$ 上是充足的。

2. 对 $X$ 上的所有相干层 $\mathcal{M}$，都存在 $m>0$，使得 $\mathcal{M}\otimes\mathcal{L}^{\otimes m}$ 是整体生成的。

3. 对 $X$ 上的所有相干理想层 $\mathcal{I}$，都存在 $m>0$，使得 $\mathcal{I}\otimes\mathcal{L}^{\otimes m}$ 是整体生成的。

4. 对 $X$ 上的所有相干层 $\mathcal{M}$，都存在 $m_0>0$，使得对所有 $m\geq m_0$，层 $\mathcal{M}\otimes\mathcal{L}^{\otimes m}$ 都是整体生成的。

5. 对 $X$ 上的所有相干理想层 $\mathcal{I}$，都存在 $m_0>0$，使得对所有 $m\geq m_0$，层 $\mathcal{I}\otimes\mathcal{L}^{\otimes m}$ 都是整体生成的。

注意，条件 4 正是 Hartshorne [3, p.153] 用作充足性的定义（或者说“高度充足”之类的定义），不过我们稍后会看到一个引理（引理 27.5），在我们的定义下事情会变得异常简单。

*证明*：显然有 $2\Rightarrow3$、$4\Rightarrow5$、$4\Rightarrow2$、$5\Rightarrow3$，所以我们将证明 $3\Rightarrow1$，然后证明 $1\Rightarrow2$，最后证明 $2\Rightarrow4$；到那时证明就完成了。

**$(3\Rightarrow1)$** 我们需要证明：对所有 $x\in X$，都存在 $m\geq 1$ 以及 $s\in\Gamma(X,\mathcal{L}^{\otimes m})$，使得 $D(s)$ 是仿射的且 $x\in D(s)$。这里使用了 $X$ 是拟紧的这一事实，而拟紧性包含在诺特概形的定义中。

令 $x\in X$，并令 $U=\operatorname{Spec}A\subseteq X$ 是 $x$ 的一个仿射开邻域。于是 $Z=X\setminus U\subseteq X$ 是 $X$ 中的闭集，我们赋予它约化闭子概形结构，从而得到一个闭浸入

$$
i:Z\longrightarrow X。
$$

等价地，我们有对应于 $Z$ 的理想层 $\mathcal{I}_Z$。由于 $X$ 是诺特的，我们知道 $\mathcal{I}_Z$ 是有限生成的。条件 3 现在说明，对于某个 $m\geq 1$，$\mathcal{I}_Z\otimes\mathcal{L}^{\otimes m}$ 是整体生成的。取

$$
s\in\Gamma(X,\mathcal{I}_Z\otimes\mathcal{L}^{\otimes m})，
$$

使得 $s$ 在 $x$ 处取值非零，即在 $x$ 上的纤维（茎）中非零。包含映射

$$
\alpha:\mathcal{I}_Z\otimes\mathcal{L}^{\otimes m}\longrightarrow\mathcal{O}_X\otimes\mathcal{L}^{\otimes m}
$$

在 $U$ 上是同构，所以

$$
\alpha(s)\in\Gamma(X,\mathcal{L}^{\otimes m})。
$$

事实上，按定义，$\alpha(s)$ 属于映射

$$
\Gamma(X,\mathcal{L}^{\otimes m})\longrightarrow\Gamma(X,i_*\mathcal{O}_Z\otimes\mathcal{L}^{\otimes m})=\Gamma(Z,i^*\mathcal{L}^{\otimes m})
$$

的核。因此 $\alpha(s)$ 在 $Z$ 上消失，于是 $Z\subseteq V(\alpha(s))$，从而 $D(\alpha(s))\subseteq U$。另一方面，由于 $s$ 的选择以及 $\alpha$ 在 $x$ 处是同构，$\alpha(s)$ 在 $x$ 处不消失。由 $D(\alpha(s))\subseteq U$ 可知

$$
D(\alpha(s))=D_U(\alpha(s)|_U)\subseteq U，
$$

而 $U$ 由引理 26.2 是仿射的，并且 $x\in D(\alpha(s))$。这就完成了这一蕴含关系的证明。

**$(1\Rightarrow2)$** 若 $\mathcal{L}$ 是充足的，我们希望证明：对所有相干层 $\mathcal{M}$，都存在 $m\geq 1$，使得 $\mathcal{M}\otimes\mathcal{L}^{\otimes m}$ 是整体生成的。取某个 $m$，使得

$$
s_1,\ldots,s_n\in\Gamma(X,\mathcal{L}^{\otimes m})
$$

是满足 $D(s_i)$ 仿射且覆盖 $X$ 的截面。这里不妨设 $m=1$，因为必要时可以用 $\mathcal{L}^{\otimes m}$ 替换 $\mathcal{L}$。令

$$
U_i=D(s_i)=\operatorname{Spec}A_i，\qquad M_i=\Gamma(U_i,\mathcal{M})。
$$

由于 $\mathcal{M}$ 是相干层，$M_i$ 是有限生成的 $A_i$-模。取 $m_{ij}\in M_i$，其中 $i=1,\ldots,n$ 且 $j=1,\ldots,N$，使得它们生成 $M_i$ 作为 $A_i$-模。引理 26.5 告诉我们

$$
M_i=\Gamma(U_i,\mathcal{M})=\operatorname*{colim}_{\cdot s_i}\Gamma(X,\mathcal{M}\otimes\mathcal{L}^{\otimes m})。
$$

我们可以取一个足够大的 $m$，使得所有 $m_{ij}$ 都在下图中映射的像内：

```tikz {embedFontCss=true}
\begin{tikzcd}[column sep=large,row sep=large]
\Gamma(X,\mathcal M\otimes\mathcal L^{\otimes m}) \arrow[r] \arrow[dr] & \Gamma(U_i,\mathcal M)=M_i \arrow[d,"s_i^m"] \\
& \Gamma(U_i,\mathcal M\otimes\mathcal L^{\otimes m})
\end{tikzcd}
```

对所有 $i$，$(\mathcal{M}\otimes\mathcal{L}^{\otimes m})|_{U_i}$ 都由 $\Gamma(X,\mathcal{M}\otimes\mathcal{L}^{\otimes m})$ 生成，这一事实意味着 $\mathcal{M}\otimes\mathcal{L}^{\otimes m}$ 是整体生成的。

**$(2\Rightarrow4)$** 现在设 $\mathcal{L}$ 是充足的，$\mathcal{M}$ 是相干层。取 $m>1$ 以及

$$
s_1,\ldots,s_n\in\Gamma(X,\mathcal{L}^{\otimes m})，
$$

使得各个 $D(s_i)$ 构成 $X$ 的一个仿射开覆盖；并且对每个 $j=0,\ldots,m-1$，取一个 $m_j$，使得

$$
(\mathcal{M}\otimes\mathcal{L}^{\otimes j})\otimes\mathcal{L}^{\otimes m_jm}
$$

是整体生成的。我们断言，对所有大于 $j+m_jm$ 最大值的 $M$，$\mathcal{M}\otimes\mathcal{L}^{\otimes M}$ 都是整体生成的。

为证明这一点，取 $j\in\{0,\ldots,m-1\}$，使得 $M-j$ 能被 $m$ 整除，于是存在某个 $l\geq 0$，使得

$$
M=j+m_jm+lm。
$$

于是

$$
\mathcal{M}\otimes\mathcal{L}^{\otimes M}=\bigl((\mathcal{M}\otimes\mathcal{L}^{\otimes j})\otimes\mathcal{L}^{\otimes m_jm}\bigr)\otimes\mathcal{L}^{\otimes lm}，
$$

其中右边的括号部分按假设是整体生成的。不过我们知道 $\mathcal{L}^{\otimes m}$ 是整体生成的（事实上由 $s_1,\ldots,s_n$ 生成）；而且，如果两个相干模是整体生成的，那么它们的张量积也是整体生成的。这一点很容易看出：满射

$$
\mathcal{O}_X^{\oplus a}\twoheadrightarrow\mathcal{M}\qquad\text{和}\qquad\mathcal{O}_X^{\oplus b}\twoheadrightarrow\mathcal{N}
$$

显然给出满射

$$
\mathcal{O}_X^{\oplus ab}\twoheadrightarrow\mathcal{M}\otimes\mathcal{N}。
$$

这就完成了证明。

**备注 27.4**：如果 $X$ 是带有充足线丛 $\mathcal{L}$ 的概形，我们看到，所有相干层 $\mathcal{M}$ 在用 $\mathcal{L}$ 扭曲之后都有许多截面。事实上，我们可以用分次环上的分次模来描述 $X$ 上相干层的范畴，其中分次环为

$$
S=\bigoplus_{m\geq 0}\Gamma(X,\mathcal{L}^{\otimes m})，
$$

所用函子为

$$
\mathcal{M}\longmapsto\bigoplus_{m\geq 0}\Gamma(X,\mathcal{M}\otimes\mathcal{L}^{\otimes m})。
$$

这个函子并不完全是范畴等价，但已经非常接近了。这就是 Proj 理论。我们可以把 Proj 看成 Spec 的推广，不过 Peter 不喜欢 Proj，所以他一直避免使用它。例如，在命题 15.2 中，我们利用 Serre 的定理之一证明了 $\mathbb{P}^n_k$ 的闭子概形由 $V(f)$ 生成，其中 $f$ 是齐次多项式，而没有使用 Proj、$V_+(I)$ 以及类似的东西。

*定理 27.1 的证明*：令 $K=K(C)$ 是曲线 $C$ 的函数域。于是存在一个定义在 $k$ 上的紧合正规曲线 $\overline{C}$，满足 $K(\overline{C})=K$，并且存在一个开嵌入

$$
j:C\lhook\joinrel\longrightarrow\overline{C}。
$$

因此，只需证明 $\overline{C}$ 是拟射影的，或者等价地，证明它是射影的。取一个开稠密仿射子集

$$
U=\operatorname{Spec}A\subseteq\overline{C}
$$

以及一个闭浸入

$$
i:U\lhook\joinrel\longrightarrow\mathbb{A}^n_k。
$$

令 $\overline{U}$ 是复合映射

$$
U\lhook\joinrel\longrightarrow\mathbb{A}^n_k\lhook\joinrel\longrightarrow\mathbb{P}^n_k
$$

的概形意义下的像。[^43] 这等价于说，$\overline{U}\subseteq\mathbb{P}^n_k$ 是一个约化闭子概形，其潜在拓扑空间 $|\overline{U}|$ 是 $|U|$ 在 $|\mathbb{P}^n_k|$ 中的闭包。于是 $U\lhook\joinrel\longrightarrow\overline{U}$ 是一个具有稠密像的开浸入，且

$$
U=\overline{U}\cap\mathbb{A}^n_k\subseteq\mathbb{P}^n_k。
$$

特别地，$\overline{U}$ 是一个定义在 $k$ 上的射影曲线。我们断言 $\overline{C}$ 同构于 $\overline{U}$ 的规范化。事实上，$\overline{U}$ 的规范化是一个定义在 $k$ 上的紧合正规曲线，且函数域为 $K$。因此根据我们对紧合正规曲线的分类，$\overline{U}$ 的规范化就是 $\overline{C}$，这就证明了我们的断言。

于是得到一个映射

$$
f:\overline{C}\longrightarrow\overline{U}，
$$

它是仿射的，因为任意规范化映射都是仿射的。我们还有

$$
i:\overline{U}\lhook\joinrel\longrightarrow\mathbb{P}^n_k。
$$

由 $\mathcal{O}(1)$ 是充足的这一事实，以及随后的引理 27.5，$f^*i^*\mathcal{O}(1)$ 是充足的。

[^43]: 习题 10 的问题 3(i) 的第一部分如下：令 $f:X\to S$ 是概形的一个态射。$f$ 的概形意义下的像（scheme theoretic image）$\operatorname{Im}(f)$ 定义为使得 $f$ 分解通过包含映射 $Z\lhook\joinrel\longrightarrow S$ 的最小闭子概形 $Z\subseteq S$。证明 $f$ 的概形意义下的像 $\operatorname{Im}(f)$ 存在。

**引理 27.5**：若 $f:X'\to X$ 是概形的一个仿射映射，且 $\mathcal{L}$ 是 $X$ 上的充足线丛，则 $f^*\mathcal{L}$ 是 $X'$ 上的充足线丛。

*证明*：取 $m\geq 1$ 以及一族 $s_1,\ldots,s_n\in\Gamma(X,\mathcal{L}^{\otimes m})$，使得 $U_i=D(s_i)$ 是 $X$ 中的仿射开集，并且

$$
X=\bigcup_{i=1}^nU_i。
$$

令

$$
t_i=f^*(s_i)\in\Gamma(X',f^*\mathcal{L}^{\otimes m})，
$$

则

$$
D(t_i)=f^{-1}(D(s_i))\subseteq X'
$$

都是仿射的，因为 $f$ 是仿射映射，$D(s_i)$ 也是仿射的。于是

$$
\begin{aligned}
\bigcup_{i=1}^nD(t_i)&=\bigcup_{i=1}^nf^{-1}(D(s_i))\\
&=f^{-1}\left(\bigcup_{i=1}^nD(s_i)\right)=f^{-1}(X)=X'，
\end{aligned}
$$

结论得证。

下周我们将讨论曲线上的线丛，并且会看到，对每一个定义在 $k$ 上的紧合正规曲线，都存在一个闭浸入 $C\lhook\joinrel\longrightarrow\mathbb{P}^3_k$。

[^44]: 我们知道 $\overline{U}$ 是紧合的，这是因为习题单 13 的问题 1 要求证明：令 $k$ 是一个域，令 $X$ 是一条曲线（特别地，$X$ 是整的），则 $X$ 是紧合的，当且仅当它的规范化 $\widetilde{X}$ 在 $k$ 上是紧合的。

