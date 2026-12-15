---
title: 第 12 讲：Kruskal-Katona 定理
date: 2026-10-16
tags:
category: mathematics/combinatorics/combinatorics-course-notes
order: 12
---

# 第 12 讲

## 12.1 Kruskal-Katona 定理

回顾：设 $m$ 的 $k$-cascade representation 为 $m=\sum_{i=1}^{\ell}\binom{a_i}{k-\ell+i}$。初始段为

$$
\operatorname{Init}\left(\binom{[n]}{k},\leqslant_{\mathrm{colex}},m\right)=\bigsqcup_{i=1}^{\ell}\left(\binom{[a_i]}{k-\ell+i}\boxtimes\{\{a_\ell+1,\ldots,a_{i+1}+1\}\}\right).
$$

**定义 12.1**：设 $\mathcal{F}\subseteq\binom{[n]}{k}$。定义：

- **下影（lower shadow）**：$\partial\mathcal{F}:=\{A\setminus\{i\}:i\in A,\ A\in\mathcal{F}\}\subseteq\binom{[n]}{k-1}$。
- **上影（upper shadow）**：$\nabla\mathcal{F}:=\{A\cup\{i\}:i\notin A,\ A\in\mathcal{F}\}\subseteq\binom{[n]}{k+1}$。

考察初始段的下影。利用乘积法则 $\partial(\mathcal{F}\boxtimes\mathcal{G})=\partial\mathcal{F}\boxtimes\mathcal{G}\cup\mathcal{F}\boxtimes\partial\mathcal{G}$（注意这里第二项为空，因为第二个因子是由一个大小大于 $0$ 的集合构成的单元素集合族），得到：

$$
\partial\operatorname{Init}\left(\binom{[n]}{k},\leqslant_{\mathrm{colex}},m\right)=\bigsqcup_{i=1}^{\ell}\left(\binom{[a_i]}{k-\ell+i-1}\boxtimes\{\{a_\ell+1,\ldots,a_{i+1}+1\}\}\right).
$$

其大小恰为

$$
\left|\partial\operatorname{Init}\left(\binom{[n]}{k},\leqslant_{\mathrm{colex}},m\right)\right|=\sum_{i=1}^{\ell}\binom{a_i}{k-\ell+i-1}=\binom{a_\ell}{k-1}+\cdots+\binom{a_1}{k-\ell}.
$$

**定理 12.2（Kruskal，1963；Katona，1968）**：设 $\mathcal{F}\subseteq\binom{[n]}{k}$ 且 $|\mathcal{F}|=m$。则

$$
|\partial\mathcal{F}|\geqslant\left|\partial\operatorname{Init}\left(\binom{[n]}{k},\leqslant_{\mathrm{colex}},m\right)\right|.
$$

换言之，colex 序中的初始段使下影的大小最小。

**注 12.3**：初始段 $\operatorname{Init}(m)$ 不一定是唯一的极值集合族。

Lovász 给出了一个有用的连续版本：

**定理 12.4（Lovász，1979）**：设 $\mathcal{F}\subseteq\binom{[n]}{k}$。若对某个实数 $x\geqslant k$ 有 $|\mathcal{F}|\geqslant\binom{x}{k}$，则

$$
|\partial\mathcal{F}|\geqslant\binom{x}{k-1}.
$$

**注 12.5**：等号 $|\partial\mathcal{F}|=\binom{x}{k-1}$ 成立，当且仅当 $x$ 是整数且 $\mathcal{F}\cong\binom{[x]}{k}$。

*证明（Frankl，1984）*：使用 shift 技术。

**引理 12.6**：对于任意集合族 $\mathcal{F}$ 及 $i<j$，下影与移位满足

$$
\partial S_{ij}(\mathcal{F})\subseteq S_{ij}(\partial\mathcal{F}).
$$

由于移位保持集合族的大小，且不增大其下影（由引理 12.6），不妨假设 $\mathcal{F}$ 对所有 $i<j$ 都满足 $S_{ij}(\mathcal{F})=\mathcal{F}$（原文称 left-compressed）。按元素 $1$ 分解 $\mathcal{F}$：

- $\mathcal{F}_1:=\{A\in\mathcal{F}:1\in A\}$。令 $\mathcal{G}:=\{A\setminus\{1\}:A\in\mathcal{F}_1\}=\mathcal{F}_1|_{[n]\setminus\{1\}}$。
- $\mathcal{F}_{\bar 1}:=\{A\in\mathcal{F}:1\notin A\}$。

**断言**：$\partial\mathcal{F}_{\bar 1}\subseteq\mathcal{G}$。

*断言的证明*：设 $A\in\partial\mathcal{F}_{\bar 1}$。则存在 $j>1$，使得 $B=A\cup\{j\}\in\mathcal{F}_{\bar 1}$。考虑集合 $C=A\cup\{1\}$。注意 $C=S_{1j}(B)$。由于 $\mathcal{F}$ 对这些移位保持不变且 $B\in\mathcal{F}$，必有 $C\in\mathcal{F}$（除非 $C$ 已经属于 $\mathcal{F}$）。因此 $A\cup\{1\}\in\mathcal{F}$，这意味着 $A\in\mathcal{G}$。$\square$

现在考察下影的结构：

$$
\partial\mathcal{F}=\partial\bigl(\{1\}\boxtimes\mathcal{G}\sqcup\mathcal{F}_{\bar 1}\bigr)=\mathcal{G}\cup\partial\mathcal{F}_{\bar 1}\cup\bigl(\{1\}\boxtimes\partial\mathcal{G}\bigr).
$$

由断言 $\partial\mathcal{F}_{\bar 1}\subseteq\mathcal{G}$，上式化为不交并：

$$
\partial\mathcal{F}=\mathcal{G}\sqcup\bigl(\{1\}\boxtimes\partial\mathcal{G}\bigr).
$$

因此 $|\partial\mathcal{F}|=|\mathcal{G}|+|\partial\mathcal{G}|$。接下来对 $k$ 和 $n$ 归纳。

**情形 1**：$|\mathcal{G}|\geqslant\binom{x-1}{k-1}$。由归纳假设（或对 $\mathcal{G}$ 使用 Lovász 定理），$|\partial\mathcal{G}|\geqslant\binom{x-1}{k-2}$。于是

$$
|\partial\mathcal{F}|\geqslant\binom{x-1}{k-1}+\binom{x-1}{k-2}=\binom{x}{k-1}.
$$

**情形 2**：$|\mathcal{G}|<\binom{x-1}{k-1}$。则 $|\mathcal{F}_{\bar 1}|=|\mathcal{F}|-|\mathcal{G}|>\binom{x}{k}-\binom{x-1}{k-1}=\binom{x-1}{k}$。对 $\mathcal{F}_{\bar 1}$ 应用定理，得 $|\partial\mathcal{F}_{\bar 1}|\geqslant\binom{x-1}{k-1}$。然而这与断言 $\partial\mathcal{F}_{\bar 1}\subseteq\mathcal{G}$ 矛盾，因为我们假设 $|\mathcal{G}|<\binom{x-1}{k-1}$。$\square$

*移位引理的证明*：我们要证明，对于任意 $i<j$，$\partial S_{ij}(\mathcal{F})\subseteq S_{ij}(\partial\mathcal{F})$。

设 $A\in\partial S_{ij}(\mathcal{F})$。按定义，存在集合 $C\in S_{ij}(\mathcal{F})$，使得对某个 $k\in C$ 有 $A=C\setminus\{k\}$。

回顾集合族的 shift 算子定义：

$$
C\in S_{ij}(\mathcal{F})\Longleftrightarrow\begin{cases}
C=S_{ij}(B)\text{，其中某个 }B\in\mathcal{F}\text{ 满足 }S_{ij}(B)\notin\mathcal{F},&\text{类型 1：shifted},\\
C\in\mathcal{F}\text{ 且 }(j\notin C\text{ 或 }i\in C\text{ 或 }S_{ij}(C)\in\mathcal{F}),&\text{类型 2：unshifted}.
\end{cases}
$$

我们按从 $C$ 中删去的元素 $k$ 分类讨论。

**情形 1**：$k\neq i$ 且 $k\neq j$。此时，删去 $k$ 与进行 shift 操作可交换：$S_{ij}(C\setminus\{k\})=S_{ij}(C)\setminus\{k\}$。

- 若 $C$ 属于类型 1（$C=S_{ij}(B)$），则 $B\in\mathcal{F}$ 且 $B=(C\setminus\{i\})\cup\{j\}$。令 $B'=B\setminus\{k\}$。由于 $B\in\mathcal{F}$，有 $B'\in\partial\mathcal{F}$。注意 $S_{ij}(B')=S_{ij}(B\setminus\{k\})=S_{ij}(B)\setminus\{k\}=C\setminus\{k\}=A$。因此 $A$ 是 $\partial\mathcal{F}$ 中一个元素 shift 后得到的集合，所以 $A\in S_{ij}(\partial\mathcal{F})$。
- 若 $C$ 属于类型 2（$C\in\mathcal{F}$），则 $A=C\setminus\{k\}\in\partial\mathcal{F}$。我们要确保 $A$ 在对 $\partial\mathcal{F}$ 作 shift 时不会被移除。仅当 $j\in A$、$i\notin A$ 且 $S_{ij}(A)\notin\partial\mathcal{F}$ 时，$A$ 才会被移除。若 $j\in A$ 且 $i\notin A$，则 $j\in C$ 且 $i\notin C$。由于 $C$ 未被 shift（类型 2），必有 $S_{ij}(C)\in\mathcal{F}$。于是 $S_{ij}(C)\setminus\{k\}\in\partial\mathcal{F}$。但 $S_{ij}(C)\setminus\{k\}=S_{ij}(C\setminus\{k\})=S_{ij}(A)$，所以 $S_{ij}(A)\in\partial\mathcal{F}$。这说明 $A$ 要么保留，要么被一个已经在其中的 $S_{ij}(A)$ 替换。无论哪种情形，都有 $A\in S_{ij}(\partial\mathcal{F})$。

**情形 2**：$k=i$。（所以 $i\in C$。）于是 $A=C\setminus\{i\}$。注意 $i\notin A$。

- 若 $C$ 属于类型 1（$C=S_{ij}(B)$），则 $B=(C\setminus\{i\})\cup\{j\}=A\cup\{j\}$。由于 $B\in\mathcal{F}$，有 $A=B\setminus\{j\}\in\partial\mathcal{F}$。因为 $i\notin A$ 且 $j\notin A$（类型 1 中 $j\notin C$），所以 $S_{ij}(A)=A$。因此 $A\in S_{ij}(\partial\mathcal{F})$。
- 若 $C$ 属于类型 2（$C\in\mathcal{F}$），则 $A\in\partial\mathcal{F}$。若 $j\notin C$，则 $j\notin A$，所以 $S_{ij}(A)=A\in S_{ij}(\partial\mathcal{F})$。若 $j\in C$，则 $i,j\in C$。$A=C\setminus\{i\}$ 含有 $j$ 而不含 $i$。考虑 $A'=S_{ij}(A)=C\setminus\{j\}$。由于 $C\in\mathcal{F}$，有 $C\setminus\{j\}\in\partial\mathcal{F}$。故 $S_{ij}(A)\in\partial\mathcal{F}$。因此 $A$ 不会从集合族中消失（或会被一个已有的元素替换），从而 $A\in S_{ij}(\partial\mathcal{F})$。

**情形 3**：$k=j$。（所以 $j\in C$。）于是 $A=C\setminus\{j\}$。注意 $j\notin A$。

- $C$ 不可能属于类型 1，因为类型 1 的集合由 $S_{ij}$ 得到，含有 $i$ 而不含 $j$。因此 $C$ 必属于类型 2（$C\in\mathcal{F}$）。
- 因而 $A=C\setminus\{j\}\in\partial\mathcal{F}$。由于 $j\notin A$，有 $S_{ij}(A)=A$。所以 $A\in S_{ij}(\partial\mathcal{F})$。

综上所有情形，均有 $A\in S_{ij}(\partial\mathcal{F})$。$\square$

*用 Kruskal-Katona 定理证明 EKR 界*：设 $\mathcal{F}\subseteq\binom{[n]}{k}$ 是相交族。对于 $n\geqslant2k$，我们要证明 $|\mathcal{F}|\leqslant\binom{n-1}{k-1}$。反设 $|\mathcal{F}|>\binom{n-1}{k-1}$。

考虑补集族：

$$
\overline{\mathcal{F}}:=\{[n]\setminus A:A\in\mathcal{F}\}\subseteq\binom{[n]}{n-k}.
$$

显然 $|\overline{\mathcal{F}}|=|\mathcal{F}|$。令 $\mathcal{G}:=\partial^{(n-k)-k}(\overline{\mathcal{F}})=\partial^{n-2k}(\overline{\mathcal{F}})\subseteq\binom{[n]}{k}$。这是 $\overline{\mathcal{F}}$ 的 $(n-2k)$ 次迭代下影。

**断言**：$\mathcal{F}\cap\mathcal{G}=\varnothing$。

*证明*：若 $A\in\mathcal{F}\cap\mathcal{G}$，则 $A\in\mathcal{G}$，这意味着 $A$ 是某个 $B\in\overline{\mathcal{F}}$ 的子集（因为 $\mathcal{G}$ 是从 $\overline{\mathcal{F}}$ 中的集合不断删去元素得到的）。所以 $A\subseteq B$。由于 $B\in\overline{\mathcal{F}}$，有 $\overline{B}\in\mathcal{F}$。但 $A\subseteq B$ 蕴含 $A\cap\overline{B}=\varnothing$。由于 $A\in\mathcal{F}$ 且 $\overline{B}\in\mathcal{F}$，这与 $\mathcal{F}$ 是相交族矛盾。$\square$

现在估计 $\mathcal{G}$ 的大小。由于 $|\overline{\mathcal{F}}|>\binom{n-1}{k-1}=\binom{n-1}{n-k}$，由 Lovász 版本的 Kruskal-Katona 定理，下影的大小必然增大。具体地，若 $|\overline{\mathcal{F}}|>\binom{n-1}{n-k}$，则 $|\partial^{n-2k}\overline{\mathcal{F}}|>\binom{n-1}{n-k-(n-2k)}=\binom{n-1}{k}$。

因此，在 $\binom{[n]}{k}$ 中有两个不交的集合族 $\mathcal{F}$ 和 $\mathcal{G}$：

$$
|\mathcal{F}|+|\mathcal{G}|>\binom{n-1}{k-1}+\binom{n-1}{k}=\binom{n}{k}.
$$

这不可能，因为含 $k$ 个元素的子集总数为 $\binom{n}{k}$。$\square$

# 第 12 讲

## 12.2 Cross-Intersection and Shadow Bounds

**定义 12.7**：设 $\mathcal{F},\mathcal{G}\subseteq2^{[n]}$。若对所有 $A\in\mathcal{F}$ 和 $B\in\mathcal{G}$ 都有 $A\cap B\neq\varnothing$，则原文称 $\mathcal{F}$ 和 $\mathcal{G}$ cross-intersecting。

**注 12.8**：集合族 $\mathcal{F}$ 是相交族，当且仅当 $\mathcal{F}$ 与自身 cross-intersecting。

**定理 12.9（Hilton，1976）**：设 $\mathcal{F}\subseteq\binom{[n]}{a}$ 且 $\mathcal{G}\subseteq\binom{[n]}{b}$。若 $\mathcal{F}$ 和 $\mathcal{G}$ cross-intersecting，则它们在 lex 中的初始段 $\operatorname{Init}\left(\binom{[n]}{a},\leqslant_{\mathrm{lex}},|\mathcal{F}|\right)$ 和 $\operatorname{Init}\left(\binom{[n]}{b},\leqslant_{\mathrm{lex}},|\mathcal{G}|\right)$ 也 cross-intersecting。

*证明*：**断言**：$\mathcal{F}$ 和 $\mathcal{G}$ cross-intersecting，当且仅当 $\partial^{n-a-b}(\overline{\mathcal{F}})\cap\mathcal{G}=\varnothing$。

**理由**：$A\cap B\neq\varnothing\Longleftrightarrow B\not\subseteq\overline{A}$。补集族 $\overline{\mathcal{F}}$ 包含于 $\binom{[n]}{n-a}$，其 $(n-a-b)$ 阶下影包含于 $\binom{[n]}{b}$。该条件说明，$\mathcal{G}$ 中没有集合是 $\mathcal{F}$ 中某个集合的补集的子集。

我们分析补集的下影的大小。注意，补集映射 $A\mapsto\overline{A}$ 反转字典序（在重新标号后则对应 colex 序）。具体地，

$$
\begin{aligned}
\left|\partial^{n-a-b}\overline{\operatorname{Init}\left(\binom{[n]}{a},\leqslant_{\mathrm{lex}},|\mathcal{F}|\right)}\right|
={}&\left|\partial^{n-a-b}\operatorname{Init}\left(\binom{[n]}{n-a},\geqslant_{\mathrm{lex}},|\mathcal{F}|\right)\right|\\
={}&\left|\partial^{n-a-b}\operatorname{Init}\left(\binom{[n]}{n-a},\leqslant_{\mathrm{colex}},|\mathcal{F}|\right)\right|\quad(i\mapsto n-i+1)\\
\leqslant{}&\left|\partial^{n-a-b}\overline{\mathcal{F}}\right|.\quad(\text{由 Kruskal-Katona 定理})
\end{aligned}
$$

若 $\mathcal{F},\mathcal{G}$ cross-intersecting，则 $\partial^{n-a-b}\overline{\mathcal{F}}$ 与 $\mathcal{G}$ 在 $\binom{[n]}{b}$ 中不交。因此

$$
\left|\partial^{n-a-b}\overline{\mathcal{F}}\right|+|\mathcal{G}|\leqslant\binom{n}{b}.
$$

代入 Kruskal-Katona 定理给出的不等式：

$$
\left|\partial^{n-a-b}\overline{\operatorname{Init}(\mathcal{F})}\right|+|\operatorname{Init}(\mathcal{G})|\leqslant\binom{n}{b}.
$$

这说明，$\mathcal{F}$ 的初始段的补集的下影与 $\mathcal{G}$ 的初始段可以不交地放入 $\binom{[n]}{b}$ 中。直观地，在 $\binom{[n]}{b}$ 的字典序中：

```tikz {embedFontCss=true}
\begin{tikzcd}[column sep=small, row sep=small]
\operatorname{Init}(\mathcal{G}) & & & \partial^{n-a-b}\overline{\operatorname{Init}(\mathcal{F})} & & \\
\fcolorbox{black}{blue!20}{\color{blue!20}\rule{3.4cm}{3mm}} \arrow[rrr, dashed, <->, "\text{不交}"{above}] & & & \fcolorbox{black}{red!20}{\color{red!20}\rule{3.4cm}{3mm}} & & \binom{[n]}{b},\ \leqslant_{\mathrm{lex}} \\
\text{最小元素} & & & \text{最大元素} & &
\end{tikzcd}
```

由于两者不交，由断言可知，这两个初始段满足 cross-intersecting 的条件。$\square$

**引理 12.10（Sperner 下影引理，1928）**：设 $\mathcal{F}\subseteq\binom{[n]}{k}$。则

$$
\frac{|\partial\mathcal{F}|}{\binom{n}{k-1}}\geqslant\frac{|\mathcal{F}|}{\binom{n}{k}}.
$$

这可以解释为一个密度论证：下影的密度至少与集合族本身的密度一样大。

*证明*：考虑集合对 $X:=\{(A,B):A\in\mathcal{F},\ B\in\partial\mathcal{F},\ B\subseteq A\}$。用两种方式计算 $|X|$：

1. 对每个 $A\in\mathcal{F}$，恰有 $k$ 个大小为 $k-1$ 的子集。因此 $|X|=|\mathcal{F}|\cdot k$。
2. 对每个 $B\in\partial\mathcal{F}$，有 $n-(k-1)=n-k+1$ 种方式将它扩充成一个大小为 $k$ 的集合。因此 $|X|\leqslant|\partial\mathcal{F}|\cdot(n-k+1)$。

合并以上不等式：

$$
|\mathcal{F}|\cdot k\leqslant|\partial\mathcal{F}|\cdot(n-k+1)\Longrightarrow\frac{|\partial\mathcal{F}|}{|\mathcal{F}|}\geqslant\frac{k}{n-k+1}=\frac{\binom{n}{k-1}}{\binom{n}{k}}.
$$

$\square$

**推论 12.11**：反复应用该引理可得

$$
\frac{|\partial^d\mathcal{F}|}{\binom{n}{k-d}}\geqslant\frac{|\mathcal{F}|}{\binom{n}{k}}.
$$

**定理 12.12（Katona，1964）**：设 $n\geqslant2k-1$，且 $\mathcal{F}\subseteq\binom{[n]}{k}$ 是相交族。则

$$
|\partial\mathcal{F}|\geqslant|\mathcal{F}|.
$$

此外，等号成立，当且仅当 $\mathcal{F}\cong\binom{[2k-1]}{k}$（即与一个基数为 $2k-1$ 的集合中所有含 $k$ 个元素的子集组成的集合族同构）。

## 12.3 反链与 Sperner 定理

**定义 12.13**：设 $(P,\leqslant)$ 是一个偏序集。

- 若子集 $C\subseteq P$ 中任意两个元素都可比较，则称 $C$ 为一条链。
- 若子集 $S\subseteq P$ 中任意两个不同元素都不可比较，则称 $S$ 为一个反链。

**例 12.14**：在布尔格 $(2^{[n]},\subseteq)$ 中，任意一层 $\binom{[n]}{k}$ 都是一个反链。

**定理 12.15（Sperner，1928）**：设 $\mathcal{F}\subseteq2^{[n]}$ 是一个反链。则

$$
|\mathcal{F}|\leqslant\binom{n}{\lfloor n/2\rfloor}.
$$

等号成立，当且仅当 $\mathcal{F}=\binom{[n]}{\lfloor n/2\rfloor}$ 或 $\mathcal{F}=\binom{[n]}{\lceil n/2\rceil}$。

为证明此定理，我们引入对称链分解方法（Symmetric Chain Decomposition，SCD）。

**定义 12.16（对称链）**：若链 $C=\{A_1\subset A_2\subset\cdots\subset A_k\}\subseteq2^{[n]}$ 满足

$$
|A_1|+|A_k|=n\qquad\text{且}\qquad|A_{i+1}|=|A_i|+1,
$$

则称 $C$ 为对称的。这意味着该链以中间层 $n/2$ 为中心。

**例 12.17**：$2^{[3]}$ 的对称链分解。该划分由 $\binom{3}{\lfloor3/2\rfloor}=3$ 条链组成。

```tikz {embedFontCss=true}
\begin{tikzcd}[row sep=small, column sep=large]
& & \{1,2,3\} \arrow[dl, no head, color=gray!35] \arrow[d, no head, color=gray!35] \arrow[dr, no head, color=gray!35] \arrow[dr, no head, color=red] & \\
& \{1,2\} \arrow[d, no head, color=gray!35] \arrow[dr, no head, color=gray!35] \arrow[drr, no head, color=green!60!black, "\textcolor{green!60!black}{\textit{链 3}}"{above, pos=0.85, yshift=5pt}] & \{1,3\} \arrow[dl, no head, color=gray!35] \arrow[dr, no head, color=gray!35] & \{2,3\} \arrow[dl, no head, color=gray!35] \arrow[d, no head, color=gray!35] \arrow[dl, no head, color=red] \\
& \{1\} \arrow[dr, no head, color=gray!35] \arrow[ur, no head, color=blue, "\textcolor{blue}{\textit{链 2}}"{left, pos=0.5, xshift=-8pt, yshift=-2pt}] & \{2\} \arrow[d, no head, color=gray!35] \arrow[d, no head, color=red, "\textcolor{red}{\textit{链 1}}"{right, pos=0.7, xshift=10pt}] & \{3\} \arrow[dl, no head, color=gray!35] \\
& & \varnothing &
\end{tikzcd}
```

原图中的绿色线段连接 $\{1,2\}$ 与 $\{3\}$，但两者在包含关系下不可比较；这里保留原图的端点，并提示这一不一致。

**关键思想**：若将 $2^{[n]}$ 划分为互不相交的对称链，则任何反链与每条链至多相交一次（因为链中的元素两两可比较）。因此

$$
|\mathcal{F}|=\sum_{C\in\mathrm{SCD}}|\mathcal{F}\cap C|\leqslant\sum_{C\in\mathrm{SCD}}1=\#\text{chains}.
$$

**定理 12.18**：布尔格 $2^{[n]}$ 存在对称链分解。

*证明*：对 $n$ 归纳。

**基例**（$n=1$）：链 $\varnothing\subset\{1\}$ 是对称的（$0+1=1$）。

**归纳步骤**：假设 $2^{[n-1]}$ 有对称链分解。设 $C=\{A_1\subset\cdots\subset A_k\}$ 是其中一条链。由 $C$ 在 $2^{[n-1]}$ 中的对称性，可构造 $2^{[n]}$ 中的两条新链：

1. $C':=\{A_1\subset\cdots\subset A_k\subset A_k\cup\{n\}\}$。
2. $C'':=\{A_1\cup\{n\}\subset\cdots\subset A_{k-1}\cup\{n\}\}$（若 $k\geqslant2$）。

验证对称性：设 $|A_1|=r$。由于 $C$ 是 $2^{[n-1]}$ 中的对称链，$|A_k|=(n-1)-r$。

- 对 $C'$：起始集合大小为 $r$，末端集合大小为 $|A_k\cup\{n\}|=n-r$。二者之和为 $n$。（故 $C'$ 在 $2^{[n]}$ 中对称。）
- 对 $C''$：起始集合大小为 $r+1$，末端集合大小为 $|A_{k-1}\cup\{n\}|=(|A_k|-1)+1=n-r-1$。二者之和为 $(r+1)+(n-r-1)=n$。（故 $C''$ 在 $2^{[n]}$ 中对称。）

由于原来的链划分了 $2^{[n-1]}$，这些新链划分了 $2^{[n]}$。$\square$

**注 12.19**：

1. 该分解不唯一（不是典范的）。
2. 长度为 $n-2k$（从大小为 $k$ 的集合开始，到大小为 $n-k$ 的集合结束）的对称链数为 $\binom{n}{k}-\binom{n}{k-1}$。
3. 分解中的链总数恰好等于偏序集的宽度：$\binom{n}{\lfloor n/2\rfloor}$。

*Sperner 界的证明*：设 $\mathcal{C}$ 是 $2^{[n]}$ 的一个对称链分解。由于 $\mathcal{F}$ 是反链，对任意链 $C\in\mathcal{C}$ 都有 $|\mathcal{F}\cap C|\leqslant1$。因此

$$
|\mathcal{F}|=\sum_{C\in\mathcal{C}}|\mathcal{F}\cap C|\leqslant|\mathcal{C}|=\binom{n}{\lfloor n/2\rfloor}.
$$

**命题 12.20（唯一性）**：若等号成立，则 $\mathcal{F}\subseteq\binom{[n]}{\lfloor n/2\rfloor}\cup\binom{[n]}{\lceil n/2\rceil}$。

*证明*：若 $|\mathcal{F}|=\binom{n}{\lfloor n/2\rfloor}$，则 $\mathcal{F}$ 必须从分解中的每条链恰好取一个元素。注意，每条对称链都经过中间层。

- 若 $n$ 为偶数，则对称链 $C$ 中大小为 $n/2$ 的唯一元素是 $C$ 的中间元素。要达到最大大小，我们必须选取这个元素。
- 若 $n$ 为奇数，则链经过大小为 $\lfloor n/2\rfloor$ 和 $\lceil n/2\rceil$ 的层。

$\square$
